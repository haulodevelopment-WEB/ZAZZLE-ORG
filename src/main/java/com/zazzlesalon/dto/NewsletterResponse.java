package com.zazzlesalon.dto;

public record NewsletterResponse(
    String email,
    String message,
    boolean subscribed
) {}
