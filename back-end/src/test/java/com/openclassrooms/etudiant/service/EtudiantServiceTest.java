package com.openclassrooms.etudiant.service;

import com.openclassrooms.etudiant.dto.EtudiantDTO;
import com.openclassrooms.etudiant.entities.Etudiant;
import com.openclassrooms.etudiant.repository.EtudiantRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

// 1. Mockito Activation
@ExtendWith(MockitoExtension.class)
class EtudiantServiceTest {

    @Mock // 2. We create a "fake" repository
    private EtudiantRepository etudiantRepository;

    @InjectMocks // 3. We inject the fake repository into the real service
    private EtudiantService etudiantService;

    @Test
    void shouldCreateEtudiant() {
        // Preparation
        EtudiantDTO dto = EtudiantDTO.builder()
                .firstName("Harry")
                .lastName("Potter")
                .email("harry@poudlard.com")
                .build();

        Etudiant savedEtudiant = Etudiant.builder()
                .id(1L)
                .firstName("Harry")
                .lastName("Potter")
                .email("harry@poudlard.com")
                .build();

        // The mock is told: "If you are called with save(), return savedStudent"
        when(etudiantRepository.save(any(Etudiant.class))).thenReturn(savedEtudiant);

        // Action
        EtudiantDTO result = etudiantService.createEtudiant(dto);

        // Assert
        assertNotNull(result.getId()); // The ID must have been generated
        assertEquals("Harry", result.getFirstName());
        verify(etudiantRepository, times(1)).save(any(Etudiant.class)); // Verify that save was successfully called
    }

    @Test
    void shouldGetAllEtudiants() {
        // Arrange
        when(etudiantRepository.findAll()).thenReturn(List.of(
                new Etudiant(1L, "Potter", "Harry", "h@p.com"),
                new Etudiant(2L, "Granger", "Hermione", "h@g.com")
        ));

        // Act
        List<EtudiantDTO> result = etudiantService.getAllEtudiants();

        // Assert
        assertEquals(2, result.size());
        assertEquals("Harry", result.get(0).getFirstName());
    }

    @Test
    void shouldUpdateEtudiant() {
        // Arrange
        Long id = 1L;
        EtudiantDTO updateDto = EtudiantDTO.builder().firstName("Harry Updated").lastName("Potter").email("h@p.com").build();
        Etudiant existingEtudiant = new Etudiant(1L, "Potter", "Harry", "h@p.com");
        
        when(etudiantRepository.findById(id)).thenReturn(Optional.of(existingEtudiant));
        when(etudiantRepository.save(any(Etudiant.class))).thenReturn(existingEtudiant); // The save operation returns the modified object

        // Act
        EtudiantDTO result = etudiantService.updateEtudiant(id, updateDto);

        // Assert
        assertEquals("Harry Updated", result.getFirstName());
        verify(etudiantRepository).save(existingEtudiant);
    }

    @Test
    void shouldDeleteEtudiant() {
        // Arrange
        Long id = 1L;
        when(etudiantRepository.existsById(id)).thenReturn(true);

        // Act
        etudiantService.deleteEtudiant(id);

        // Assert
        verify(etudiantRepository).deleteById(id);
    }
}