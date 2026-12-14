package com.agriscan.orders;

import jakarta.validation.constraints.NotNull;

public record UpdateOrderPayload(@NotNull OrderStatus status, String cancelReason) {}
