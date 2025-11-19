package com.openclassrooms.etudiant.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.Collections;

import static org.junit.jupiter.api.Assertions.*;

@ExtendWith(MockitoExtension.class)
class JwtServiceTest {

    @InjectMocks
    private JwtService jwtService;

    @BeforeEach
    void setUp() {
        // Injection manuelle de la clé secrète (car @Value ne marche pas sans Spring Context)
        ReflectionTestUtils.setField(jwtService, "secretKey", "MaSuperCleSecreteTropLonguePourEtreDevinee123456");
    }

    @Test
    void shouldGenerateAndValidateToken() {
        // Arrange
        UserDetails user = new User("guillaume", "pass", Collections.emptyList());

        // Act
        String token = jwtService.generateToken(user);

        // Assert
        assertNotNull(token);
        assertTrue(jwtService.isTokenValid(token, user));
        assertEquals("guillaume", jwtService.extractUsername(token));
    }

    @Test
    void shouldFailValidationForDifferentUser() {
        // Arrange
        UserDetails user = new User("guillaume", "pass", Collections.emptyList());
        UserDetails otherUser = new User("harry", "pass", Collections.emptyList());
        String token = jwtService.generateToken(user);

        // Assert
        assertFalse(jwtService.isTokenValid(token, otherUser));
    }
}