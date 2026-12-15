package com.agriscan.garden;

import com.agriscan.users.User;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.UUID;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

@Entity
@Table(name = "garden_plants")
public class GardenPlant {
    @Id @GeneratedValue private UUID id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false) private User user;
    @Column(name = "ai_label", nullable = false, length = 180) private String aiLabel;
    @Column(name = "custom_name", nullable = false, length = 180) private String customName;
    @Column(name = "image_url", columnDefinition = "text") private String imageUrl;
    @Column(name = "user_goal", nullable = false, length = 40) private String userGoal;
    @Column(name = "current_condition", nullable = false, length = 240) private String currentCondition;
    @Column(name = "roadmap_summary", columnDefinition = "text") private String roadmapSummary = "";
    @Column(name = "current_stage_index", nullable = false) private int currentStageIndex = 0;
    @Column(name = "progress_percentage", nullable = false) private int progressPercentage = 0;
    @Column(nullable = false, length = 24) private String status = "IN_PROGRESS";
    @Column(name = "last_interaction_date", nullable = false) private Instant lastInteractionDate = Instant.now();
    @CreationTimestamp @Column(name = "created_at", nullable = false, updatable = false) private Instant createdAt;
    @UpdateTimestamp @Column(name = "updated_at", nullable = false) private Instant updatedAt;

    protected GardenPlant() {}

    public GardenPlant(User user, String plantName, String customName, String imageUrl,
                       String userGoal, String currentCondition) {
        this.user = user;
        this.aiLabel = plantName;
        this.customName = customName == null || customName.isBlank() ? plantName : customName;
        this.imageUrl = imageUrl;
        this.userGoal = userGoal;
        this.currentCondition = currentCondition;
    }

    public UUID getId() { return id; }
    public User getUser() { return user; }
    public String getAiLabel() { return aiLabel; }
    public String getCustomName() { return customName; }
    public String getImageUrl() { return imageUrl; }
    public String getUserGoal() { return userGoal; }
    public String getCurrentCondition() { return currentCondition; }
    public String getRoadmapSummary() { return roadmapSummary; }
    public int getCurrentStageIndex() { return currentStageIndex; }
    public int getProgressPercentage() { return progressPercentage; }
    public String getStatus() { return status; }
    public Instant getLastInteractionDate() { return lastInteractionDate; }
    public Instant getCreatedAt() { return createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }

    public void updateCheckIn(String imageUrl) {
        if (imageUrl != null && !imageUrl.isBlank()) this.imageUrl = imageUrl;
        this.lastInteractionDate = Instant.now();
    }
}
