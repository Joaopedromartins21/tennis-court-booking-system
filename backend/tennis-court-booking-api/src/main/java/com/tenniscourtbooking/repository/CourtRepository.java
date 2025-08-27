package com.tenniscourtbooking.repository;

import com.tenniscourtbooking.model.Court;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface CourtRepository extends JpaRepository<Court, UUID> {
    List<Court> findByIsAvailable(Boolean isAvailable);
}

