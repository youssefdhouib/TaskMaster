package com.gestiontaches.controller;

import com.gestiontaches.dto.DashboardStatsDTO;
import com.gestiontaches.dto.TaskDTO;
import com.gestiontaches.dto.TaskRequest;
import com.gestiontaches.entity.enums.TaskStatus;
import com.gestiontaches.service.TaskService;
import javax.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Task Management Controller
 * 
 * Provides RESTful endpoints for performing CRUD operations on Tasks.
 * This controller also handles task-specific business actions like:
 * - Filtering tasks by status or category.
 * - Sorting tasks by priority or due date.
 * - Searching tasks by title.
 * - Fetching dashboard statistics for the current user.
 */
@RestController
@RequestMapping("/api/tasks")
@RequiredArgsConstructor
public class TaskController {

    private final TaskService taskService;

    /**
     * Retrieves all tasks associated with the authenticated user.
     */
    @GetMapping
    public ResponseEntity<List<TaskDTO>> getAllTasks() {
        return ResponseEntity.ok(taskService.getAllTasks());
    }

    /**
     * Fetches details of a specific task by its ID.
     */
    @GetMapping("/{id}")
    public ResponseEntity<TaskDTO> getTaskById(@PathVariable Long id) {
        return ResponseEntity.ok(taskService.getTaskById(id));
    }

    /**
     * Creates a new task and assigns it to the authenticated user.
     */
    @PostMapping
    public ResponseEntity<TaskDTO> createTask(@Valid @RequestBody TaskRequest request) {
        return new ResponseEntity<>(taskService.createTask(request), HttpStatus.CREATED);
    }

    /**
     * Updates an existing task's information.
     */
    @PutMapping("/{id}")
    public ResponseEntity<TaskDTO> updateTask(@PathVariable Long id, @Valid @RequestBody TaskRequest request) {
        return ResponseEntity.ok(taskService.updateTask(id, request));
    }

    /**
     * Quickly updates the status of a task (e.g., mark as Completed).
     */
    @PatchMapping("/{id}/status")
    public ResponseEntity<TaskDTO> changeTaskStatus(@PathVariable Long id, @RequestParam TaskStatus status) {
        return ResponseEntity.ok(taskService.changeTaskStatus(id, status));
    }

    /**
     * Permanently deletes a task.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(@PathVariable Long id) {
        taskService.deleteTask(id);
        return ResponseEntity.noContent().build();
    }

    // --- Search and Analytics ---

    /**
     * Provides aggregated statistics (counts, completion rates) for the user's dashboard.
     */
    @GetMapping("/stats")
    public ResponseEntity<DashboardStatsDTO> getDashboardStats() {
        return ResponseEntity.ok(taskService.getDashboardStats());
    }
}
