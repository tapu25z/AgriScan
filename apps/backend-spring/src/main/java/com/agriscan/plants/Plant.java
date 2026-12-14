package com.agriscan.plants;

import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OrderColumn;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

@Entity
@Table(name = "plants")
public class Plant {
    @Id @GeneratedValue private UUID id;
    @Column(name = "common_name", nullable = false, length = 160) private String commonName;
    @Column(name = "scientific_name", nullable = false, length = 200) private String scientificName;
    @Column(length = 160) private String family;
    @Column(columnDefinition = "text") private String description;
    @Column(columnDefinition = "text") private String uses;
    @Column(columnDefinition = "text") private String care;
    @ElementCollection
    @CollectionTable(name = "plant_categories", joinColumns = @JoinColumn(name = "plant_id"))
    @Column(name = "category", nullable = false, length = 100)
    @OrderColumn(name = "position")
    private List<String> category = new ArrayList<>();
    @ElementCollection
    @CollectionTable(name = "plant_images", joinColumns = @JoinColumn(name = "plant_id"))
    @Column(name = "image_url", nullable = false, columnDefinition = "text")
    @OrderColumn(name = "position")
    private List<String> images = new ArrayList<>();
    @Column(name = "growth_rate", length = 60) private String growthRate;
    @Column(length = 60) private String light;
    @Column(length = 60) private String water;
    @Column(length = 120) private String height;
    @Column(name = "flowering_time", length = 120) private String floweringTime;
    @Column(name = "suitable_location", length = 200) private String suitableLocation;
    @Column(length = 200) private String soil;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private PlantStatus status = PlantStatus.APPROVED;
    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false) private Instant createdAt;
    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false) private Instant updatedAt;

    protected Plant() {}
    public Plant(String commonName, String scientificName, String family, String description,
                 String uses, String care, List<String> category, List<String> images,
                 String growthRate, String light, String water, String height,
                 String floweringTime, String suitableLocation, String soil, PlantStatus status) {
        this.commonName = commonName; this.scientificName = scientificName; this.family = family;
        this.description = description; this.uses = uses; this.care = care;
        this.category = category == null ? new ArrayList<>() : new ArrayList<>(category);
        this.images = images == null ? new ArrayList<>() : new ArrayList<>(images);
        this.growthRate = growthRate; this.light = light; this.water = water; this.height = height;
        this.floweringTime = floweringTime; this.suitableLocation = suitableLocation; this.soil = soil;
        this.status = status == null ? PlantStatus.PENDING : status;
    }
    public UUID getId() { return id; }
    public String getCommonName() { return commonName; }
    public String getScientificName() { return scientificName; }
    public String getFamily() { return family; }
    public String getDescription() { return description; }
    public String getUses() { return uses; }
    public String getCare() { return care; }
    public List<String> getCategory() { return category; }
    public List<String> getImages() { return images; }
    public String getGrowthRate() { return growthRate; }
    public String getLight() { return light; }
    public String getWater() { return water; }
    public String getHeight() { return height; }
    public String getFloweringTime() { return floweringTime; }
    public String getSuitableLocation() { return suitableLocation; }
    public String getSoil() { return soil; }
    public PlantStatus getStatus() { return status; }
    public Instant getCreatedAt() { return createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
}
