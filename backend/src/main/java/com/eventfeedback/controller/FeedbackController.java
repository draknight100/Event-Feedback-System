
package com.eventfeedback.controller;

import com.eventfeedback.entity.Feedback;
import com.eventfeedback.repository.FeedbackRepository;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Locale;

@RestController
@RequestMapping("/api/feedback")
@CrossOrigin(origins = "http://localhost:5173")
public class FeedbackController {

    private final FeedbackRepository feedbackRepository;

    public FeedbackController(FeedbackRepository feedbackRepository) {
        this.feedbackRepository = feedbackRepository;
    }

    // SUBMIT FEEDBACK
    @PostMapping
    public Feedback submitFeedback(@RequestBody Feedback feedback) {

        // Student email is required
        if (feedback.getStudentEmail() == null ||
                feedback.getStudentEmail().isBlank()) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Student email is required"
            );
        }

        // Normalize email
        String email = feedback.getStudentEmail()
                .trim()
                .toLowerCase(Locale.ROOT);

        feedback.setStudentEmail(email);

        // Check whether this email already submitted feedback
        if (feedbackRepository.existsByStudentEmailIgnoreCase(email)) {

            throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "You have already submitted your feedback."
            );
        }

        // Minimum 3 stars and maximum 5 stars
        if (feedback.getRating() < 3 || feedback.getRating() > 5) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Rating must be between 3 and 5 stars"
            );
        }

        // Experience is required
        if (feedback.getExperience() == null ||
                feedback.getExperience().isBlank()) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Event experience is required"
            );
        }

        try {
            return feedbackRepository.save(feedback);

        } catch (DataIntegrityViolationException exception) {

            // Handles simultaneous duplicate submissions
            throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "You have already submitted your feedback."
            );
        }
    }

    // VIEW ALL FEEDBACK
    @GetMapping
    public List<Feedback> getAllFeedback() {
        return feedbackRepository.findAll();
    }
}
