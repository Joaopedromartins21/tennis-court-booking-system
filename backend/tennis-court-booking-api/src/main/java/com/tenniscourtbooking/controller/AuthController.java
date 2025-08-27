package com.tenniscourtbooking.controller;

import com.tenniscourtbooking.dto.LoginDto;
import com.tenniscourtbooking.dto.UserRegistrationDto;
import com.tenniscourtbooking.model.User;
import com.tenniscourtbooking.security.JwtUtil;
import com.tenniscourtbooking.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserService userService;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody UserRegistrationDto registrationDto) {
        try {
            User user = userService.registerUser(registrationDto);
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Usuário registrado com sucesso");
            response.put("userId", user.getId());
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(error);
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody LoginDto loginDto) {
        Optional<User> userOpt = userService.findByUsername(loginDto.getUsername());
        
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            if (userService.validatePassword(loginDto.getPassword(), user.getPassword())) {
                String token = jwtUtil.generateToken(user.getUsername(), user.getId());
                
                Map<String, Object> response = new HashMap<>();
                response.put("token", token);
                response.put("userId", user.getId());
                response.put("username", user.getUsername());
                response.put("fullName", user.getFullName());
                
                return ResponseEntity.ok(response);
            }
        }
        
        Map<String, String> error = new HashMap<>();
        error.put("error", "Credenciais inválidas");
        return ResponseEntity.badRequest().body(error);
    }
}

