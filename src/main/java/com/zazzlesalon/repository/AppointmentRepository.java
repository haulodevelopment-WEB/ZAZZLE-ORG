package com.zazzlesalon.repository;

import com.zazzlesalon.entity.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    boolean existsByLocationAndStylistAndAppointmentDateAndAppointmentTime(
        String location,
        String stylist,
        LocalDate appointmentDate,
        String appointmentTime
    );

    List<Appointment> findByLocationAndStylistAndAppointmentDate(
        String location,
        String stylist,
        LocalDate appointmentDate
    );

    Optional<Appointment> findByBookingReference(String bookingReference);
}
