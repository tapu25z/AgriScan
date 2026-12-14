package com.agriscan.plants;

import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PlantRepository extends JpaRepository<Plant, UUID> {
    List<Plant> findByStatusOrderByCommonNameAsc(PlantStatus status);
}
