package com.gestiontaches.service;

import com.gestiontaches.dto.AuthRequest;
import com.gestiontaches.dto.AuthResponse;
import com.gestiontaches.dto.RegisterRequest;
import com.gestiontaches.entity.User;
import com.gestiontaches.repository.UserRepository;
import com.gestiontaches.security.JwtUtil;
import com.gestiontaches.security.UserDetailsImpl;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Authentication Service
 * 
 * Contains the core business logic for user lifecycle events.
 * This service handles password encryption, user persistence, and 
 * coordinates with Spring Security to validate credentials and issue JWTs.
 */
@Service
@RequiredArgsConstructor
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    /**
     * Registers a new user in the system.
     * Encrypts the password before saving and automatically logs the user in.
     */
    @Transactional
    public AuthResponse register(RegisterRequest registerRequest) {
        if (userRepository.existsByEmail(registerRequest.getEmail())) {
            throw new IllegalArgumentException("Erreur: L'email est déjà utilisé !");
        }

        User user = User.builder()
                .nom(registerRequest.getNom())
                .prenom(registerRequest.getPrenom())
                .email(registerRequest.getEmail())
                .motDePasse(passwordEncoder.encode(registerRequest.getMotDePasse()))
                .build();

        userRepository.save(user);

        return authenticateAndGenerateToken(registerRequest.getEmail(), registerRequest.getMotDePasse());
    }

    public AuthResponse login(AuthRequest authRequest) {
        return authenticateAndGenerateToken(authRequest.getEmail(), authRequest.getMotDePasse());
    }

    /**
     * Helper method to authenticate credentials with Spring Security 
     * and generate a response containing the JWT and user profile.
     */
    private AuthResponse authenticateAndGenerateToken(String email, String password) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(email, password));

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtUtil.generateJwtToken(authentication);

        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();

        return new AuthResponse(
                jwt,
                userDetails.getId(),
                userDetails.getNom(),
                userDetails.getPrenom(),
                userDetails.getUsername()
        );
    }
}
