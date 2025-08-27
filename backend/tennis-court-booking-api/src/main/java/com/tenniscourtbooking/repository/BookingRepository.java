package com.tenniscourtbooking.repository;

import com.tenniscourtbooking.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Repository
public interface BookingRepository extends JpaRepository<Booking, UUID> {
    List<Booking> findByUserId(UUID userId);
    List<Booking> findByCourtId(UUID courtId);
    
    @Query("SELECT b FROM Booking b WHERE b.court.id = :courtId AND " +
           "((b.startTime <= :endTime AND b.endTime >= :startTime)) AND " +
           "b.status = 'CONFIRMED'")
    List<Booking> findConflictingBookings(@Param("courtId") UUID courtId, 
                                         @Param("startTime") LocalDateTime startTime, 
                                         @Param("endTime") LocalDateTime endTime);
}

