package com.gestiontaches.dto;

import com.gestiontaches.entity.enums.TaskPriority;
import com.gestiontaches.entity.enums.TaskStatus;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
public class TaskDTO {
    private Long id;
    private String titre;
    private String description;
    private LocalDateTime dateCreation;
    private LocalDate dateLimite;
    private TaskStatus statut;
    private TaskPriority priorite;
    private Long categorieId;
    private String categorieNom;
}
