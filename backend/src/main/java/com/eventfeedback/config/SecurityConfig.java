
package com.eventfeedback.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http)
            throws Exception {

        http
            .cors(Customizer.withDefaults())

            .csrf(csrf -> csrf.disable())

            .authorizeHttpRequests(auth -> auth

                // Allow CORS preflight requests
                .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()

                // Allow public pages
                .requestMatchers("/", "/error").permitAll()

                // Student and admin login/register
                .requestMatchers(
                    HttpMethod.POST,
                    "/api/students/register",
                    "/api/students/login",
                    "/api/admin/login"
                ).permitAll()

                // Public feedback endpoints
                .requestMatchers(
                    HttpMethod.POST,
                    "/api/feedback"
                ).permitAll()

                .requestMatchers(
                    HttpMethod.GET,
                    "/api/feedback",
                    "/api/feedback/**"
                ).permitAll()

                // Protect remaining endpoints
                .anyRequest().authenticated()
            );

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration config = new CorsConfiguration();

        // Frontend URLs
        config.setAllowedOrigins(
            List.of(
                "http://localhost:5173",
                "https://event-feedback-frontend.onrender.com"
            )
        );

        // Allow required HTTP methods
        config.setAllowedMethods(
            List.of(
                "GET",
                "POST",
                "PUT",
                "DELETE",
                "PATCH",
                "OPTIONS"
            )
        );

        // Allow all request headers
        config.setAllowedHeaders(
            List.of("*")
        );

        // Allow browser access to response headers
        config.setExposedHeaders(
            List.of("Authorization")
        );

        // Cache preflight response
        config.setMaxAge(3600L);

        UrlBasedCorsConfigurationSource source =
            new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/**", config);

        return source;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
