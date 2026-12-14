package com.agriscan.products;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;
import java.util.List;

public record ProductPayload(
        @NotBlank @Size(max = 160) String name,
        @NotBlank String description,
        @NotNull @DecimalMin("0.00") BigDecimal price,
        @DecimalMin("0.00") BigDecimal originalPrice,
        @NotNull ProductCategory category,
        List<String> images,
        Integer stock,
        String brand,
        String usageInstructions) {}
