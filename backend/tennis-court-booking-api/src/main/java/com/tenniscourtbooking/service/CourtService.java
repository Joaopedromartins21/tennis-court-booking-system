package com.tenniscourtbooking.service;

import com.tenniscourtbooking.model.Court;
import com.tenniscourtbooking.repository.CourtRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class CourtService {

    @Autowired
    private CourtRepository courtRepository;

    public List<Court> getAllCourts() {
        return courtRepository.findAll();
    }

    public Optional<Court> getCourtById(UUID id) {
        return courtRepository.findById(id);
    }

    public List<Court> getAvailableCourts() {
        return courtRepository.findByIsAvailable(true);
    }

    public Court createCourt(Court court) {
        return courtRepository.save(court);
    }

    public Court updateCourt(UUID id, Court courtDetails) {
        Optional<Court> optionalCourt = courtRepository.findById(id);
        if (optionalCourt.isPresent()) {
            Court court = optionalCourt.get();
            court.setName(courtDetails.getName());
            court.setType(courtDetails.getType());
            court.setIsAvailable(courtDetails.getIsAvailable());
            return courtRepository.save(court);
        }
        throw new RuntimeException("Quadra não encontrada");
    }

    public void deleteCourt(UUID id) {
        courtRepository.deleteById(id);
    }
}

