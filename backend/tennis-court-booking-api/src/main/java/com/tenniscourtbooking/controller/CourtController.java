package com.tenniscourtbooking.controller;

import com.tenniscourtbooking.model.Court;
import com.tenniscourtbooking.service.CourtService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/courts")
@CrossOrigin(origins = "*")
public class CourtController {

    @Autowired
    private CourtService courtService;

    @GetMapping
    public ResponseEntity<List<Court>> getAllCourts() {
        List<Court> courts = courtService.getAllCourts();
        return ResponseEntity.ok(courts);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Court> getCourtById(@PathVariable UUID id) {
        Optional<Court> court = courtService.getCourtById(id);
        if (court.isPresent()) {
            return ResponseEntity.ok(court.get());
        }
        return ResponseEntity.notFound().build();
    }

    @PostMapping
    public ResponseEntity<Court> createCourt(@RequestBody Court court) {
        try {
            Court createdCourt = courtService.createCourt(court);
            return ResponseEntity.ok(createdCourt);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<Court> updateCourt(@PathVariable UUID id, @RequestBody Court courtDetails) {
        try {
            Court updatedCourt = courtService.updateCourt(id, courtDetails);
            return ResponseEntity.ok(updatedCourt);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCourt(@PathVariable UUID id) {
        try {
            courtService.deleteCourt(id);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }
}

