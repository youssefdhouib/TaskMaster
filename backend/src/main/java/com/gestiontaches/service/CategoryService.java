package com.gestiontaches.service;

import com.gestiontaches.dto.CategoryDTO;
import com.gestiontaches.dto.CategoryRequest;
import com.gestiontaches.entity.Category;
import com.gestiontaches.exception.ResourceNotFoundException;
import com.gestiontaches.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Category Service
 * 
 * Manages the lifecycle of task categories.
 * Ensures that category names are unique and prevents deletion of categories 
 * that are still linked to active tasks to maintain data integrity.
 */
@Service
@RequiredArgsConstructor
public class CategoryService {

    private final CategoryRepository categoryRepository;

    /**
     * Lists all available categories.
     */
    @Transactional(readOnly = true)
    public List<CategoryDTO> getAllCategories() {
        return categoryRepository.findAll().stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    /**
     * Finds a category by its primary identifier.
     */
    @Transactional(readOnly = true)
    public CategoryDTO getCategoryById(Long id) {
        Category category = getCategoryEntity(id);
        return mapToDTO(category);
    }

    /**
     * Creates a new category after checking for name uniqueness.
     */
    @Transactional
    public CategoryDTO createCategory(CategoryRequest request) {
        if (categoryRepository.existsByNom(request.getNom())) {
            throw new IllegalArgumentException("Une catégorie avec ce nom existe déjà");
        }

        Category category = Category.builder()
                .nom(request.getNom())
                .description(request.getDescription())
                .build();

        category = categoryRepository.save(category);
        return mapToDTO(category);
    }

    /**
     * Updates an existing category.
     */
    @Transactional
    public CategoryDTO updateCategory(Long id, CategoryRequest request) {
        Category category = getCategoryEntity(id);

        if (!category.getNom().equals(request.getNom()) && categoryRepository.existsByNom(request.getNom())) {
            throw new IllegalArgumentException("Une catégorie avec ce nom existe déjà");
        }

        category.setNom(request.getNom());
        category.setDescription(request.getDescription());

        category = categoryRepository.save(category);
        return mapToDTO(category);
    }

    /**
     * Removes a category if it is empty (has no associated tasks).
     */
    @Transactional
    public void deleteCategory(Long id) {
        Category category = getCategoryEntity(id);
        if (!category.getTasks().isEmpty()) {
            throw new IllegalArgumentException("Impossible de supprimer la catégorie car elle contient des tâches");
        }
        categoryRepository.delete(category);
    }

    /**
     * Internal helper to fetch the Entity and throw an exception if not found.
     */
    public Category getCategoryEntity(Long id) {
        return categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Catégorie non trouvée avec l'id : " + id));
    }

    /**
     * Maps a Category entity to a CategoryDTO for API consumption.
     */
    private CategoryDTO mapToDTO(Category category) {
        return CategoryDTO.builder()
                .id(category.getId())
                .nom(category.getNom())
                .description(category.getDescription())
                .build();
    }
}
