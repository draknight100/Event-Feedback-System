
package com.eventfeedback.config;

import com.eventfeedback.entity.Admin;
import com.eventfeedback.repository.AdminRepository;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class AdminDataInitializer {

    @Bean
    public CommandLineRunner createDefaultAdmins(
            AdminRepository adminRepository,
            PasswordEncoder passwordEncoder) {

        return args -> {

            String password1 = System.getenv("ADMIN1_PASSWORD");
            String password2 = System.getenv("ADMIN2_PASSWORD");

            if (password1 == null || password1.isBlank()
                    || password2 == null || password2.isBlank()) {

                System.out.println(
                    "Admin passwords not configured. Default admins not created."
                );
                return;
            }

            String email1 = "selvakumaransk77@gmail.com";
            String email2 = "mathupriyathulasi2006@gmail.com";

            if (!adminRepository.existsByEmail(email1)) {
                Admin admin1 = new Admin(
                    email1,
                    passwordEncoder.encode(password1)
                );

                adminRepository.save(admin1);
                System.out.println("First default admin created.");
            }

            if (!adminRepository.existsByEmail(email2)) {
                Admin admin2 = new Admin(
                    email2,
                    passwordEncoder.encode(password2)
                );

                adminRepository.save(admin2);
                System.out.println("Second default admin created.");
            }
        };
    }
}
