package com.agriscan.garden;

import com.agriscan.users.User;
import com.agriscan.users.UserRepository;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/my-garden")
public class GardenController {
    private final GardenPlantRepository gardenPlants;
    private final UserRepository users;

    public GardenController(GardenPlantRepository gardenPlants, UserRepository users) {
        this.gardenPlants = gardenPlants;
        this.users = users;
    }

    @GetMapping
    public List<Map<String, Object>> list(@AuthenticationPrincipal Jwt jwt) {
        UUID userId = userId(jwt);
        return gardenPlants.findByUserIdOrderByLastInteractionDateDesc(userId).stream()
                .map(this::toMap).toList();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> add(@AuthenticationPrincipal Jwt jwt, @RequestBody Map<String, Object> body) {
        UUID userId = userId(jwt);
        String plantName = required(body, "plantName");
        String diseaseName = required(body, "diseaseName");
        String userGoal = required(body, "userGoal");
        User user = users.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Người dùng không tồn tại"));
        GardenPlant plant = gardenPlants.save(new GardenPlant(user, plantName,
                optional(body, "customName"), optional(body, "imageUrl"), userGoal,
                diseaseName.equalsIgnoreCase("Khỏe mạnh") ? "Khỏe mạnh" : "Đang điều trị: " + diseaseName));
        return Map.of("message", "Đã thêm cây vào khu vườn", "data", toMap(plant));
    }

    @PostMapping("/{id}/check-in")
    public Map<String, Object> checkIn(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id,
                                       @RequestBody Map<String, Object> body) {
        GardenPlant plant = find(id, userId(jwt));
        plant.updateCheckIn(optional(body, "imageUrl"));
        gardenPlants.save(plant);
        return Map.of("requireRegeneration", false, "message", "Đã cập nhật tình trạng cây",
                "progressPercentage", plant.getProgressPercentage(), "status", plant.getStatus());
    }

    @DeleteMapping("/{id}")
    public Map<String, String> remove(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id) {
        gardenPlants.delete(find(id, userId(jwt)));
        return Map.of("message", "Đã xóa cây khỏi khu vườn");
    }

    private GardenPlant find(UUID id, UUID userId) {
        return gardenPlants.findByIdAndUserId(id, userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Không tìm thấy cây trong khu vườn"));
    }

    private UUID userId(Jwt jwt) {
        if (jwt == null) throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Vui lòng đăng nhập lại");
        return UUID.fromString(jwt.getSubject());
    }

    private String required(Map<String, Object> body, String field) {
        String value = optional(body, field);
        if (value == null) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Thiếu thông tin " + field);
        return value;
    }

    private String optional(Map<String, Object> body, String field) {
        Object value = body.get(field);
        if (value == null) return null;
        String text = value.toString().trim();
        return text.isEmpty() ? null : text;
    }

    private Map<String, Object> toMap(GardenPlant plant) {
        Map<String, Object> map = new HashMap<>();
        map.put("_id", plant.getId().toString());
        map.put("userId", plant.getUser().getId().toString());
        map.put("aiLabel", plant.getAiLabel());
        map.put("customName", plant.getCustomName());
        map.put("imageUrl", plant.getImageUrl());
        map.put("userGoal", plant.getUserGoal());
        map.put("currentCondition", plant.getCurrentCondition());
        map.put("roadmapSummary", plant.getRoadmapSummary());
        map.put("growthStages", List.of());
        map.put("currentStageIndex", plant.getCurrentStageIndex());
        map.put("progressPercentage", plant.getProgressPercentage());
        map.put("lastInteractionDate", plant.getLastInteractionDate());
        map.put("careRoadmap", List.of());
        map.put("status", plant.getStatus());
        return map;
    }
}
