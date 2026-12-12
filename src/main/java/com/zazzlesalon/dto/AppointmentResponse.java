package com.zazzlesalon.dto;

import com.zazzlesalon.entity.Appointment;

import java.time.Instant;
import java.time.LocalDate;

public record AppointmentResponse(
    String bookingReference,
    String location,
    String experience,
    Integer durationMinutes,
    String stylist,
    LocalDate appointmentDate,
    String appointmentTime,
    String customerName,
    String status,
    Instant createdAt
) {
    public static AppointmentResponse from(Appointment appointment) {
        return new AppointmentResponse(
            appointment.getBookingReference(),
            appointment.getLocation(),
            appointment.getExperience(),
            appointment.getDurationMinutes(),
            appointment.getStylist(),
            appointment.getAppointmentDate(),
            appointment.getAppointmentTime(),
            appointment.getCustomerName(),
            appointment.getStatus(),
            appointment.getCreatedAt()
        );
    }
}
