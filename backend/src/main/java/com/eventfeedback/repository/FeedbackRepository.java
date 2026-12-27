
package com.eventfeedback.repository;

import com.eventfeedback.entity.Feedback;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FeedbackRepository extends JpaRepository<Feedback, Long> {

    boolean existsByStudentEmailIgnoreCase(String studentEmail);

}
