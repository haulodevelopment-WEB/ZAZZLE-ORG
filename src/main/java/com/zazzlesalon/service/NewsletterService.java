package com.zazzlesalon.service;

import com.zazzlesalon.dto.NewsletterResponse;
import com.zazzlesalon.dto.NewsletterSubscribeRequest;
import com.zazzlesalon.entity.NewsletterSubscription;
import com.zazzlesalon.exception.ConflictException;
import com.zazzlesalon.repository.NewsletterSubscriptionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class NewsletterService {

    private final NewsletterSubscriptionRepository repository;

    @Transactional
    public NewsletterResponse subscribe(NewsletterSubscribeRequest request) {
        String normalizedEmail = request.email().trim().toLowerCase();

        if (repository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new ConflictException("This email is already subscribed to The Journal.");
        }

        try {
            repository.save(NewsletterSubscription.builder()
                .email(normalizedEmail)
                .active(true)
                .build());
        } catch (DataIntegrityViolationException ex) {
            throw new ConflictException("This email is already subscribed to The Journal.");
        }

        return new NewsletterResponse(
            normalizedEmail,
            "Thank you for subscribing to The Journal.",
            true
        );
    }
}
