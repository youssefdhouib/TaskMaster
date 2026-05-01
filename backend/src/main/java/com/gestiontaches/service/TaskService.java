package com.gestiontaches.service;

import com.gestiontaches.dto.DashboardStatsDTO;
import com.gestiontaches.dto.TaskDTO;
import com.gestiontaches.dto.TaskRequest;
import com.gestiontaches.entity.Category;
import com.gestiontaches.entity.Task;
import com.gestiontaches.entity.User;
import com.gestiontaches.entity.enums.TaskStatus;
import com.gestiontaches.exception.ResourceNotFoundException;
import com.gestiontaches.exception.UnauthorizedException;
import com.gestiontaches.repository.TaskRepository;
import com.gestiontaches.repository.UserRepository;
import com.gestiontaches.security.UserDetailsImpl;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TaskService {

    private final TaskRepository taskRepository;
    private final CategoryService categoryService;
    private final UserRepository userRepository;

    private User getCurrentUser() {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        return userRepository.findById(userDetails.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Utilisateur non trouvé"));
    }

    @Transactional(readOnly = true)
    public List<TaskDTO> getAllTasks() {
        User user = getCurrentUser();
        return taskRepository.findByUtilisateurId(user.getId()).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public TaskDTO getTaskById(Long id) {
        Task task = getTaskEntityAndVerifyOwnership(id);
        return mapToDTO(task);
    }

    @Transactional
    public TaskDTO createTask(TaskRequest request) {
        User user = getCurrentUser();
        Category category = categoryService.getCategoryEntity(request.getCategorieId());

        Task task = Task.builder()
                .titre(request.getTitre())
                .description(request.getDescription())
                .dateLimite(request.getDateLimite())
                .statut(request.getStatut())
                .priorite(request.getPriorite())
                .categorie(category)
                .utilisateur(user)
                .build();

        task = taskRepository.save(task);
        return mapToDTO(task);
    }

    @Transactional
    public TaskDTO updateTask(Long id, TaskRequest request) {
        Task task = getTaskEntityAndVerifyOwnership(id);
        Category category = categoryService.getCategoryEntity(request.getCategorieId());

        task.setTitre(request.getTitre());
        task.setDescription(request.getDescription());
        task.setDateLimite(request.getDateLimite());
        task.setStatut(request.getStatut());
        task.setPriorite(request.getPriorite());
        task.setCategorie(category);

        task = taskRepository.save(task);
        return mapToDTO(task);
    }

    @Transactional
    public TaskDTO changeTaskStatus(Long id, TaskStatus status) {
        Task task = getTaskEntityAndVerifyOwnership(id);
        task.setStatut(status);
        task = taskRepository.save(task);
        return mapToDTO(task);
    }

    @Transactional
    public void deleteTask(Long id) {
        Task task = getTaskEntityAndVerifyOwnership(id);
        taskRepository.delete(task);
    }

    @Transactional(readOnly = true)
    public List<TaskDTO> getTasksByStatus(TaskStatus status) {
        User user = getCurrentUser();
        return taskRepository.findByUtilisateurIdAndStatut(user.getId(), status).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<TaskDTO> getTasksByCategory(Long categoryId) {
        User user = getCurrentUser();
        return taskRepository.findByUtilisateurIdAndCategorieId(user.getId(), categoryId).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<TaskDTO> getTasksOrderedByPriority() {
        User user = getCurrentUser();
        return taskRepository.findByUtilisateurIdOrderByPrioriteDesc(user.getId()).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<TaskDTO> getTasksOrderedByDueDate() {
        User user = getCurrentUser();
        return taskRepository.findByUtilisateurIdOrderByDateLimiteAsc(user.getId()).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<TaskDTO> searchTasksByTitle(String title) {
        User user = getCurrentUser();
        return taskRepository.findByUtilisateurIdAndTitreContainingIgnoreCase(user.getId(), title).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public DashboardStatsDTO getDashboardStats() {
        User user = getCurrentUser();
        Long userId = user.getId();

        long total = taskRepository.countByUtilisateurId(userId);
        long todo = taskRepository.countByUtilisateurIdAndStatut(userId, TaskStatus.TODO);
        long inProgress = taskRepository.countByUtilisateurIdAndStatut(userId, TaskStatus.IN_PROGRESS);
        long done = taskRepository.countByUtilisateurIdAndStatut(userId, TaskStatus.DONE);

        return DashboardStatsDTO.builder()
                .totalTasks(total)
                .todoTasks(todo)
                .inProgressTasks(inProgress)
                .doneTasks(done)
                .build();
    }

    private Task getTaskEntityAndVerifyOwnership(Long id) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Tâche non trouvée avec l'id : " + id));

        User currentUser = getCurrentUser();
        if (!task.getUtilisateur().getId().equals(currentUser.getId())) {
            throw new UnauthorizedException("Vous n'êtes pas autorisé à accéder à cette tâche");
        }

        return task;
    }

    private TaskDTO mapToDTO(Task task) {
        return TaskDTO.builder()
                .id(task.getId())
                .titre(task.getTitre())
                .description(task.getDescription())
                .dateCreation(task.getDateCreation())
                .dateLimite(task.getDateLimite())
                .statut(task.getStatut())
                .priorite(task.getPriorite())
                .categorieId(task.getCategorie().getId())
                .categorieNom(task.getCategorie().getNom())
                .build();
    }
}
