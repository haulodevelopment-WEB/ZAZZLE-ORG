package com.zazzlesalon.dto;

import jakarta.validation.constraints.*;

import java.time.LocalDate;

public record CreateAppointmentRequest(
    @NotBlank(message = "Location is required")
    @Size(max = 120)
    String location,

    @NotBlank(message = "Experience is required")
    @Size(max = 60)
    String experience,

    @NotBlank(message = "Stylist is required")
    @Size(max = 80)
    String stylist,

    @NotNull(message = "Appointment date is required")
    @FutureOrPresent(message = "Appointment date cannot be in the past")
    LocalDate appointmentDate,

    @NotBlank(message = "Appointment time is required")
    @Size(max = 20)
    String appointmentTime,

    @NotBlank(message = "Full name is required")
    @Size(max = 120)
    String customerName,

    @NotBlank(message = "Phone number is required")
    @Pattern(regexp = "^[+0-9\\s()-]{7,25}$", message = "Please enter a valid phone number")
    String customerPhone,

    @NotBlank(message = "Email address is required")
    @Email(message = "Please enter a valid email address")
    @Size(max = 160)
    String customerEmail,

    @Size(max = 500)
    String notes
) {}
