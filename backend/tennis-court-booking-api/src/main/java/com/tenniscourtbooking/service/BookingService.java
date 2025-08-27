package com.tenniscourtbooking.service;

import com.tenniscourtbooking.dto.BookingDto;
import com.tenniscourtbooking.model.Booking;
import com.tenniscourtbooking.model.Court;
import com.tenniscourtbooking.model.User;
import com.tenniscourtbooking.repository.BookingRepository;
import com.tenniscourtbooking.repository.CourtRepository;
import com.tenniscourtbooking.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private CourtRepository courtRepository;

    @Autowired
    private UserRepository userRepository;

    public Booking createBooking(BookingDto bookingDto, UUID userId) {
        // Verificar se a quadra existe
        Optional<Court> courtOpt = courtRepository.findById(bookingDto.getCourtId());
        if (!courtOpt.isPresent()) {
            throw new RuntimeException("Quadra não encontrada");
        }

        // Verificar se o usuário existe
        Optional<User> userOpt = userRepository.findById(userId);
        if (!userOpt.isPresent()) {
            throw new RuntimeException("Usuário não encontrado");
        }

        // Verificar conflitos de horário
        List<Booking> conflictingBookings = bookingRepository.findConflictingBookings(
                bookingDto.getCourtId(), bookingDto.getStartTime(), bookingDto.getEndTime());
        
        if (!conflictingBookings.isEmpty()) {
            throw new RuntimeException("Horário já está ocupado");
        }

        // Criar agendamento
        Booking booking = new Booking();
        booking.setCourt(courtOpt.get());
        booking.setUser(userOpt.get());
        booking.setStartTime(bookingDto.getStartTime());
        booking.setEndTime(bookingDto.getEndTime());

        // Adicionar oponente se fornecido
        if (bookingDto.getOpponentUserId() != null) {
            Optional<User> opponentOpt = userRepository.findById(bookingDto.getOpponentUserId());
            if (opponentOpt.isPresent()) {
                booking.setOpponentUser(opponentOpt.get());
            }
        }

        return bookingRepository.save(booking);
    }

    public List<Booking> getBookingsByUser(UUID userId) {
        return bookingRepository.findByUserId(userId);
    }

    public List<Booking> getBookingsByCourt(UUID courtId) {
        return bookingRepository.findByCourtId(courtId);
    }

    public Optional<Booking> getBookingById(UUID id) {
        return bookingRepository.findById(id);
    }

    public Booking updateBooking(UUID id, BookingDto bookingDto) {
        Optional<Booking> bookingOpt = bookingRepository.findById(id);
        if (!bookingOpt.isPresent()) {
            throw new RuntimeException("Agendamento não encontrado");
        }

        Booking booking = bookingOpt.get();
        
        // Atualizar oponente se fornecido
        if (bookingDto.getOpponentUserId() != null) {
            Optional<User> opponentOpt = userRepository.findById(bookingDto.getOpponentUserId());
            if (opponentOpt.isPresent()) {
                booking.setOpponentUser(opponentOpt.get());
            }
        }

        return bookingRepository.save(booking);
    }

    public void cancelBooking(UUID id) {
        Optional<Booking> bookingOpt = bookingRepository.findById(id);
        if (bookingOpt.isPresent()) {
            Booking booking = bookingOpt.get();
            booking.setStatus("CANCELLED");
            bookingRepository.save(booking);
        } else {
            throw new RuntimeException("Agendamento não encontrado");
        }
    }
}

