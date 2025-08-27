package com.tenniscourtbooking.repository;

import com.tenniscourtbooking.model.Racket;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface RacketRepository extends JpaRepository<Racket, UUID> {
    List<Racket> findByUserId(UUID userId);
}

