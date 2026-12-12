package com.zazzlesalon;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;

import java.time.LocalDate;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
class AppointmentControllerTest {

    @Autowired
    private WebApplicationContext context;

    private MockMvc mockMvc;

    @BeforeEach
    void setUp() {
        this.mockMvc = MockMvcBuilders.webAppContextSetup(context).build();
    }

    @Test
    void createAndPreventDuplicateBooking() throws Exception {
        LocalDate futureDate = LocalDate.now().plusDays(10);
        String payload = """
            {
              "location": "Coimbatore — Race Course",
              "experience": "CUT",
              "stylist": "Ananya",
              "appointmentDate": "%s",
              "appointmentTime": "11:30 AM",
              "customerName": "Aanya Sharma",
              "customerPhone": "+91 98765 43210",
              "customerEmail": "aanya@example.com",
              "notes": "Trim and layers"
            }
            """.formatted(futureDate);

        // First booking succeeds with 201 Created
        mockMvc.perform(post("/api/appointments")
                .contentType(MediaType.APPLICATION_JSON)
                .content(payload))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.bookingReference").isNotEmpty())
            .andExpect(jsonPath("$.durationMinutes").value(90))
            .andExpect(jsonPath("$.status").value("CONFIRMED"));

        // Duplicate booking for same location + stylist + date + time returns 409 Conflict
        mockMvc.perform(post("/api/appointments")
                .contentType(MediaType.APPLICATION_JSON)
                .content(payload))
            .andExpect(status().isConflict())
            .andExpect(jsonPath("$.status").value(409));

        // Availability endpoint lists the booked time
        mockMvc.perform(get("/api/appointments/availability")
                .param("location", "Coimbatore — Race Course")
                .param("stylist", "Ananya")
                .param("date", futureDate.toString()))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.bookedTimes[0]").value("11:30 AM"));
    }

    @Test
    void rejectInvalidAppointmentRequest() throws Exception {
        String invalidPayload = """
            {
              "location": "",
              "experience": "CUT",
              "stylist": "Ananya",
              "appointmentDate": "%s",
              "appointmentTime": "11:30 AM",
              "customerName": "",
              "customerPhone": "12",
              "customerEmail": "not-an-email"
            }
            """.formatted(LocalDate.now().plusDays(5));

        mockMvc.perform(post("/api/appointments")
                .contentType(MediaType.APPLICATION_JSON)
                .content(invalidPayload))
            .andExpect(status().isBadRequest())
            .andExpect(jsonPath("$.status").value(400))
            .andExpect(jsonPath("$.errors").isMap());
    }
}
