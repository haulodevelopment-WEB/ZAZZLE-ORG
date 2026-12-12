package com.zazzlesalon.repository;

import com.zazzlesalon.entity.NewsletterSubscription;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface NewsletterSubscriptionRepository extends JpaRepository<NewsletterSubscription, Long> {

    boolean existsByEmailIgnoreCase(String email);

    Optional<NewsletterSubscription> findByEmailIgnoreCase(String email);
}
