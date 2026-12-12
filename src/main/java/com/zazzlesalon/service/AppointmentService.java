package com.zazzlesalon.service;

import com.zazzlesalon.dto.AppointmentResponse;
import com.zazzlesalon.dto.CreateAppointmentRequest;
import com.zazzlesalon.entity.Appointment;
import com.zazzlesalon.exception.ConflictException;
import com.zazzlesalon.repository.AppointmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AppointmentService {

    private static final Map<String, Integer> EXPERIENCE_DURATIONS = Map.of(
        "CUT", 90,
        "COLOUR", 120,
        "STYLING", 60,
        "TREATMENTS", 75,
        "BRIDAL", 180
    );

    private final AppointmentRepository appointmentRepository;

    @Transactional
    public AppointmentResponse createAppointment(CreateAppointmentRequest req) {
        String experienceKey = req.experience().trim().toUpperCase();
        Integer duration = EXPERIENCE_DURATIONS.get(experienceKey);
        if (duration == null) {
            throw new IllegalArgumentException("Unsupported experience: " + req.experience());
        }

        String location = req.location().trim();
        String stylist = req.stylist().trim();
        String time = req.appointmentTime().trim();

        if (appointmentRepository.existsByLocationAndStylistAndAppointmentDateAndAppointmentTime(
                location, stylist, req.appointmentDate(), time)) {
            throw new ConflictException(
                "This time slot is already booked with " + stylist + " at " + location + ". Please select another time."
            );
        }

        Appointment appointment = Appointment.builder()
            .bookingReference("ZAZ-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase())
            .location(location)
            .experience(experienceKey)
            .durationMinutes(duration)
            .stylist(stylist)
            .appointmentDate(req.appointmentDate())
            .appointmentTime(time)
            .customerName(req.customerName().trim())
            .customerPhone(req.customerPhone().trim())
            .customerEmail(req.customerEmail().trim().toLowerCase())
            .notes(req.notes() != null && !req.notes().isBlank() ? req.notes().trim() : null)
            .status("CONFIRMED")
            .build();

        try {
            Appointment saved = appointmentRepository.save(appointment);
            return AppointmentResponse.from(saved);
        } catch (DataIntegrityViolationException ex) {
            throw new ConflictException(
                "This time slot is already booked with " + stylist + " at " + location + ". Please select another time."
            );
        }
    }

    @Transactional(readOnly = true)
    public List<String> getBookedTimes(String location, String stylist, LocalDate date) {
        return appointmentRepository
            .findByLocationAndStylistAndAppointmentDate(location.trim(), stylist.trim(), date)
            .stream()
            .map(Appointment::getAppointmentTime)
            .toList();
    }
}
