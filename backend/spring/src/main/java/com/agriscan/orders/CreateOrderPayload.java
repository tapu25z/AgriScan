package com.agriscan.orders;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.List;

public record CreateOrderPayload(
        @NotBlank String sellerId,
        @NotEmpty List<@Valid Item> items,
        @NotBlank String shippingAddress,
        @NotBlank String phoneNumber,
        @NotNull PaymentMethod paymentMethod) {
    public record Item(@NotBlank String productId, @Min(1) int quantity) {}
}
