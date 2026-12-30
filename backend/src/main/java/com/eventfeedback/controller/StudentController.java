
package com.eventfeedback.controller;

import com.eventfeedback.entity.Student;
import com.eventfeedback.repository.StudentRepository;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final StudentRepository studentRepository;
    private final PasswordEncoder passwordEncoder;

    public StudentController(
            StudentRepository studentRepository,
            PasswordEncoder passwordEncoder) {

        this.studentRepository = studentRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // STUDENT REGISTRATION
    @PostMapping("/register")
    public Map<String, Object> register(@RequestBody Student student) {

        if (student.getName() == null || student.getName().isBlank()
                || student.getRollNo() == null || student.getRollNo().isBlank()
                || student.getDepartment() == null || student.getDepartment().isBlank()
                || student.getEmail() == null || student.getEmail().isBlank()
                || student.getPassword() == null || student.getPassword().isBlank()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "All fields are required"
            );
        }

        if (studentRepository.existsByEmail(student.getEmail())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Email already registered"
            );
        }

        if (studentRepository.existsByRollNo(student.getRollNo())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Roll number already registered"
            );
        }

        student.setPassword(
                passwordEncoder.encode(student.getPassword())
        );

        Student savedStudent = studentRepository.save(student);

        return Map.of(
                "message", "Student registration successful",
                "id", savedStudent.getId(),
                "name", savedStudent.getName(),
                "rollNo", savedStudent.getRollNo(),
                "department", savedStudent.getDepartment(),
                "email", savedStudent.getEmail()
        );
    }

    // STUDENT LOGIN
    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Student student) {

        if (student.getEmail() == null || student.getEmail().isBlank()
                || student.getPassword() == null || student.getPassword().isBlank()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Email and password are required"
            );
        }

        Student existingStudent = studentRepository
                .findByEmail(student.getEmail())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "Invalid email or password"
                ));

        if (!passwordEncoder.matches(
                student.getPassword(),
                existingStudent.getPassword())) {

            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Invalid email or password"
            );
        }

        return Map.of(
                "message", "Student login successful",
                "id", existingStudent.getId(),
                "name", existingStudent.getName(),
                "rollNo", existingStudent.getRollNo(),
                "department", existingStudent.getDepartment(),
                "email", existingStudent.getEmail()
        );
    }
}
