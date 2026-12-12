package com.zazzlesalon.controller;

import com.zazzlesalon.dto.AppointmentResponse;
import com.zazzlesalon.dto.CreateAppointmentRequest;
import com.zazzlesalon.service.AppointmentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/appointments")
@RequiredArgsConstructor
public class AppointmentController {

    private final AppointmentService appointmentService;

    @PostMapping
    public ResponseEntity<AppointmentResponse> create(@Valid @RequestBody CreateAppointmentRequest request) {
        AppointmentResponse response = appointmentService.createAppointment(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/availability")
    public ResponseEntity<Map<String, List<String>>> availability(
        @RequestParam String location,
        @RequestParam String stylist,
        @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date
    ) {
        List<String> bookedTimes = appointmentService.getBookedTimes(location, stylist, date);
        return ResponseEntity.ok(Map.of("bookedTimes", bookedTimes));
    }
}
