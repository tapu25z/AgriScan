package com.agriscan.garden;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface GardenPlantRepository extends JpaRepository<GardenPlant, UUID> {
    List<GardenPlant> findByUserIdOrderByLastInteractionDateDesc(UUID userId);
    Optional<GardenPlant> findByIdAndUserId(UUID id, UUID userId);
}
