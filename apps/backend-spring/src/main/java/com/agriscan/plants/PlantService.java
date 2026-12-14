package com.agriscan.plants;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class PlantService {
    private final PlantRepository plants;
    public PlantService(PlantRepository plants) { this.plants = plants; }

    @Transactional(readOnly = true)
    public List<Map<String, Object>> list() {
        return plants.findByStatusOrderByCommonNameAsc(PlantStatus.APPROVED).stream().map(this::summary).toList();
    }

    @Transactional(readOnly = true)
    public Map<String, Object> get(String id) {
        Plant plant = plants.findById(parse(id)).filter(p -> p.getStatus() == PlantStatus.APPROVED)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Không tìm thấy loại cây này"));
        Map<String, Object> detail = summary(plant);
        detail.put("description", plant.getDescription()); detail.put("uses", plant.getUses());
        detail.put("care", plant.getCare()); detail.put("height", plant.getHeight());
        detail.put("floweringTime", plant.getFloweringTime()); detail.put("suitableLocation", plant.getSuitableLocation());
        detail.put("soil", plant.getSoil()); detail.put("diseases", List.of()); detail.put("diseasesInfo", List.of());
        detail.put("createdAt", plant.getCreatedAt()); detail.put("updatedAt", plant.getUpdatedAt());
        return detail;
    }

    @Transactional
    public Map<String, Object> contribute(PlantPayload payload) {
        Plant plant = new Plant(payload.commonName(), payload.scientificName(), payload.family(), payload.description(),
                payload.uses(), payload.care(), payload.category(), payload.images(), payload.growthRate(),
                payload.light(), payload.water(), payload.height(), payload.floweringTime(),
                payload.suitableLocation(), payload.soil(), PlantStatus.PENDING);
        return detailMap(plants.save(plant));
    }

    private Map<String, Object> summary(Plant p) {
        Map<String, Object> map = new HashMap<>();
        map.put("id", p.getId().toString()); map.put("commonName", p.getCommonName());
        map.put("scientificName", p.getScientificName()); map.put("family", p.getFamily());
        map.put("images", p.getImages()); map.put("status", p.getStatus()); map.put("category", p.getCategory());
        map.put("growthRate", p.getGrowthRate()); map.put("light", p.getLight()); map.put("water", p.getWater());
        return map;
    }
    private Map<String, Object> detailMap(Plant p) {
        Map<String, Object> map = summary(p);
        map.put("description", p.getDescription()); map.put("uses", p.getUses()); map.put("care", p.getCare());
        map.put("createdAt", p.getCreatedAt()); map.put("updatedAt", p.getUpdatedAt());
        return map;
    }
    private UUID parse(String id) {
        try { return UUID.fromString(id); }
        catch (IllegalArgumentException exception) { throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "ID không hợp lệ"); }
    }
}
