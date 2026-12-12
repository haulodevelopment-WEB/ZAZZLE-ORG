package com.zazzlesalon.controller;

import com.zazzlesalon.dto.NewsletterResponse;
import com.zazzlesalon.dto.NewsletterSubscribeRequest;
import com.zazzlesalon.service.NewsletterService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/newsletter")
@RequiredArgsConstructor
public class NewsletterController {

    private final NewsletterService newsletterService;

    @PostMapping("/subscribe")
    public ResponseEntity<NewsletterResponse> subscribe(@Valid @RequestBody NewsletterSubscribeRequest request) {
        NewsletterResponse response = newsletterService.subscribe(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}
