package com.gestiontaches.dto;

import com.gestiontaches.entity.enums.TaskPriority;
import com.gestiontaches.entity.enums.TaskStatus;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class TaskRequest {
    @NotBlank(message = "Le titre est obligatoire")
    private String titre;

    private String description;

    @NotNull(message = "La date limite est obligatoire")
    private LocalDate dateLimite;

    @NotNull(message = "Le statut est obligatoire")
    private TaskStatus statut;

    @NotNull(message = "La priorité est obligatoire")
    private TaskPriority priorite;

    @NotNull(message = "La catégorie est obligatoire")
    private Long categorieId;
}
