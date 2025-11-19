package com.openclassrooms.etudiant.mapper;

import com.openclassrooms.etudiant.dto.RegisterDTO;
import com.openclassrooms.etudiant.entities.User;
import org.junit.jupiter.api.Test;
import org.mapstruct.factory.Mappers;

import static org.junit.jupiter.api.Assertions.assertEquals;

class UserDtoMapperTest {

    private final UserDtoMapper mapper = Mappers.getMapper(UserDtoMapper.class);

    @Test
    void shouldMapToEntity() {
        // Arrange
        RegisterDTO dto = new RegisterDTO();
        dto.setLogin("test@test.com");
        dto.setFirstName("John");
        dto.setLastName("Doe");
        dto.setPassword("1234");

        // Act
        User user = mapper.toEntity(dto);

        // Assert
        assertEquals(dto.getLogin(), user.getLogin()); // Warning: login = email
        assertEquals(dto.getFirstName(), user.getFirstName());
        assertEquals(dto.getLastName(), user.getLastName());
        assertEquals(dto.getPassword(), user.getPassword());
    }
}