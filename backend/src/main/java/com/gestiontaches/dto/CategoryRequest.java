package com.gestiontaches.dto;

import javax.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class CategoryRequest {
    @NotBlank(message = "Le nom de la catégorie est obligatoire")
    private String nom;

    private String description;
}
