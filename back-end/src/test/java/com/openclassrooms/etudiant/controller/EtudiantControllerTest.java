package com.openclassrooms.etudiant.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.openclassrooms.etudiant.dto.EtudiantDTO;
import com.openclassrooms.etudiant.repository.EtudiantRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.testcontainers.service.connection.ServiceConnection;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.testcontainers.containers.MySQLContainer;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;

import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.is;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@Testcontainers
class EtudiantControllerTest {

    @Container // Launching a real MySQL database in Docker for testing
    // WARNING: We are using version 8.0 to avoid the MySQL 9.0 bug.
    @ServiceConnection
    static MySQLContainer<?> mysql = new MySQLContainer<>("mysql:8.0");

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private EtudiantRepository etudiantRepository;

    @Autowired
    private ObjectMapper objectMapper; // To convert objects to JSON

    @BeforeEach
    void setUp() {
        etudiantRepository.deleteAll(); // Clean the database before each test
    }

    @Test
    @WithMockUser(username = "admin") // Simulate a logged-in user!
    void shouldCreateEtudiant() throws Exception {
        EtudiantDTO etudiant = EtudiantDTO.builder()
                .firstName("Ron")
                .lastName("Weasley")
                .email("ron@poudlard.com")
                .build();

        mockMvc.perform(post("/api/etudiants")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(etudiant)))
                .andExpect(status().isCreated()) // Check code 201
                .andExpect(jsonPath("$.firstName", is("Ron"))) // Check the returned JSON
                .andExpect(jsonPath("$.id").exists());
    }

    @Test
    @WithMockUser(username = "admin")
    void shouldGetAllEtudiants() throws Exception {
        // First, we manually insert it into the database.
        createEtudiantInDb("Hermione", "Granger", "h@g.com");
        createEtudiantInDb("Draco", "Malfoy", "d@m.com");

        mockMvc.perform(get("/api/etudiants"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(2)))
                .andExpect(jsonPath("$[0].firstName", is("Hermione")));
    }

    @Test
    @WithMockUser(username = "admin")
    void shouldDeleteEtudiant() throws Exception {
        Long id = createEtudiantInDb("Neville", "Longbottom", "n@l.com");

        mockMvc.perform(delete("/api/etudiants/" + id))
                .andExpect(status().isNoContent()); // 204

        // Check that the database is empty
        mockMvc.perform(get("/api/etudiants/" + id))
                .andExpect(status().isNotFound()); // Must return 404
    }

    // Utility method for testing
    private Long createEtudiantInDb(String prenom, String nom, String email) {
        EtudiantDTO dto = EtudiantDTO.builder().firstName(prenom).lastName(nom).email(email).build();
        try {
            String response = mockMvc.perform(post("/api/etudiants")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(dto)))
                    .andReturn().getResponse().getContentAsString();
            return objectMapper.readValue(response, EtudiantDTO.class).getId();
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

    @Test
    @WithMockUser(username = "admin")
    void shouldReturn404NotFoundForUnknownId() throws Exception {
        mockMvc.perform(get("/api/etudiants/999"))
                .andExpect(status().isNotFound()); // Must be 404
    }

}