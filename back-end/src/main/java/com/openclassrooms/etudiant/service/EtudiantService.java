package com.openclassrooms.etudiant.service;

import com.openclassrooms.etudiant.dto.EtudiantDTO;
import com.openclassrooms.etudiant.entities.Etudiant;
import com.openclassrooms.etudiant.repository.EtudiantRepository;
import jakarta.persistence.EntityNotFoundException;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class EtudiantService {

    private final EtudiantRepository repository;

    // READ ALL
    public List<EtudiantDTO> getAllEtudiants() {
        return repository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    // READ ONE
    public EtudiantDTO getEtudiantById(Long id) {
        return repository.findById(id)
                .map(this::toDTO)
                .orElseThrow(() -> new EntityNotFoundException("Etudiant non trouvé avec l'ID : " + id));
    }

    // CREATE
    @Transactional
    public EtudiantDTO createEtudiant(EtudiantDTO dto) {
        Etudiant etudiant = toEntity(dto);
        etudiant.setId(null); 
        Etudiant saved = repository.save(etudiant);
        return toDTO(saved);
    }

    // UPDATE
    @Transactional
    public EtudiantDTO updateEtudiant(Long id, EtudiantDTO dto) {
        Etudiant existing = repository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Etudiant non trouvé"));
        
        existing.setFirstName(dto.getFirstName());
        existing.setLastName(dto.getLastName());
        existing.setEmail(dto.getEmail());
        
        Etudiant updated = repository.save(existing);
        return toDTO(updated);
    }

    // DELETE
    @Transactional
    public void deleteEtudiant(Long id) {
        if (!repository.existsById(id)) {
            throw new EntityNotFoundException("Etudiant non trouvé");
        }
        repository.deleteById(id);
    }

    private EtudiantDTO toDTO(Etudiant etudiant) {
        return EtudiantDTO.builder()
                .id(etudiant.getId())
                .firstName(etudiant.getFirstName())
                .lastName(etudiant.getLastName())
                .email(etudiant.getEmail())
                .build();
    }

    private Etudiant toEntity(EtudiantDTO dto) {
        return Etudiant.builder()
                .id(dto.getId())
                .firstName(dto.getFirstName())
                .lastName(dto.getLastName())
                .email(dto.getEmail())
                .build();
    }
}