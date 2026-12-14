package com.agriscan.plants;

import jakarta.validation.constraints.NotBlank;
import java.util.List;

public record PlantPayload(
        @NotBlank String commonName,
        @NotBlank String scientificName,
        String family,
        String description,
        String uses,
        String care,
        List<String> category,
        List<String> images,
        String growthRate,
        String light,
        String water,
        String height,
        String floweringTime,
        String suitableLocation,
        String soil) {}
