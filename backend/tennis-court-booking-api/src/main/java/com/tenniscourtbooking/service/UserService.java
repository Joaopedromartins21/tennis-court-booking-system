package com.tenniscourtbooking.service;

import com.tenniscourtbooking.dto.UserRegistrationDto;
import com.tenniscourtbooking.model.Racket;
import com.tenniscourtbooking.model.User;
import com.tenniscourtbooking.repository.RacketRepository;
import com.tenniscourtbooking.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;
import java.util.UUID;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RacketRepository racketRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public User registerUser(UserRegistrationDto registrationDto) {
        // Verificar se username ou email já existem
        if (userRepository.existsByUsername(registrationDto.getUsername())) {
            throw new RuntimeException("Username já existe");
        }
        if (userRepository.existsByEmail(registrationDto.getEmail())) {
            throw new RuntimeException("Email já existe");
        }

        // Criar usuário
        User user = new User();
        user.setUsername(registrationDto.getUsername());
        user.setPassword(passwordEncoder.encode(registrationDto.getPassword()));
        user.setEmail(registrationDto.getEmail());
        user.setFullName(registrationDto.getFullName());
        user.setPhoneNumber(registrationDto.getPhoneNumber());

        User savedUser = userRepository.save(user);

        // Criar raquete se informações foram fornecidas
        if (registrationDto.getRacketBrand() != null && !registrationDto.getRacketBrand().isEmpty()) {
            Racket racket = new Racket();
            racket.setUser(savedUser);
            racket.setBrand(registrationDto.getRacketBrand());
            racket.setModel(registrationDto.getRacketModel());
            racket.setWeightGrams(registrationDto.getRacketWeightGrams());
            racket.setHeadSizeSqIn(registrationDto.getRacketHeadSizeSqIn());
            racketRepository.save(racket);
        }

        return savedUser;
    }

    public Optional<User> findByUsername(String username) {
        return userRepository.findByUsername(username);
    }

    public Optional<User> findById(UUID id) {
        return userRepository.findById(id);
    }

    public boolean validatePassword(String rawPassword, String encodedPassword) {
        return passwordEncoder.matches(rawPassword, encodedPassword);
    }
}

