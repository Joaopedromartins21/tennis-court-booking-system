package com.tenniscourtbooking.dto;

import java.time.LocalDateTime;
import java.util.UUID;

public class BookingDto {
    private UUID courtId;
    private UUID opponentUserId;
    private LocalDateTime startTime;
    private LocalDateTime endTime;

    // Constructors
    public BookingDto() {}

    public BookingDto(UUID courtId, UUID opponentUserId, LocalDateTime startTime, LocalDateTime endTime) {
        this.courtId = courtId;
        this.opponentUserId = opponentUserId;
        this.startTime = startTime;
        this.endTime = endTime;
    }

    // Getters and Setters
    public UUID getCourtId() {
        return courtId;
    }

    public void setCourtId(UUID courtId) {
        this.courtId = courtId;
    }

    public UUID getOpponentUserId() {
        return opponentUserId;
    }

    public void setOpponentUserId(UUID opponentUserId) {
        this.opponentUserId = opponentUserId;
    }

    public LocalDateTime getStartTime() {
        return startTime;
    }

    public void setStartTime(LocalDateTime startTime) {
        this.startTime = startTime;
    }

    public LocalDateTime getEndTime() {
        return endTime;
    }

    public void setEndTime(LocalDateTime endTime) {
        this.endTime = endTime;
    }
}

