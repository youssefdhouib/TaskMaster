package com.gestiontaches.repository;

import com.gestiontaches.entity.Task;
import com.gestiontaches.entity.enums.TaskPriority;
import com.gestiontaches.entity.enums.TaskStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Task Data Access Object
 * 
 * Defines the database contract for Task entities.
 * Includes custom query methods to filter, sort, and search tasks
 * specifically for a given user (identified by utilisateurId).
 */
@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByUtilisateurId(Long utilisateurId);
    List<Task> findByUtilisateurIdAndStatut(Long utilisateurId, TaskStatus statut);
    List<Task> findByUtilisateurIdAndCategorieId(Long utilisateurId, Long categorieId);
    List<Task> findByUtilisateurIdOrderByPrioriteDesc(Long utilisateurId);
    List<Task> findByUtilisateurIdOrderByDateLimiteAsc(Long utilisateurId);
    List<Task> findByUtilisateurIdAndTitreContainingIgnoreCase(Long utilisateurId, String titre);
    
    // Stats
    long countByUtilisateurIdAndStatut(Long utilisateurId, TaskStatus statut);
    long countByUtilisateurId(Long utilisateurId);
}
