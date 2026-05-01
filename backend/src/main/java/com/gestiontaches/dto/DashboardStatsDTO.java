package com.gestiontaches.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class DashboardStatsDTO {
    private long totalTasks;
    private long todoTasks;
    private long inProgressTasks;
    private long doneTasks;
}
