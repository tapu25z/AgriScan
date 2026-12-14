package com.agriscan.orders;

import jakarta.validation.Valid;
import java.util.Map;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
    private final OrderService service;
    public OrderController(OrderService service) { this.service = service; }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> create(@AuthenticationPrincipal Jwt jwt, @Valid @RequestBody CreateOrderPayload payload) {
        return service.create(UUID.fromString(jwt.getSubject()), payload);
    }

    @GetMapping("/my-orders")
    public Map<String, Object> buyerOrders(@AuthenticationPrincipal Jwt jwt,
            @RequestParam(defaultValue = "1") int page, @RequestParam(defaultValue = "10") int limit) {
        return service.buyerOrders(UUID.fromString(jwt.getSubject()), page, limit);
    }

    @GetMapping("/shop-orders")
    public Map<String, Object> sellerOrders(@AuthenticationPrincipal Jwt jwt,
            @RequestParam(defaultValue = "1") int page, @RequestParam(defaultValue = "10") int limit) {
        return service.sellerOrders(UUID.fromString(jwt.getSubject()), page, limit);
    }

    @PatchMapping("/{id}/status")
    public Map<String, Object> updateStatus(@AuthenticationPrincipal Jwt jwt, @PathVariable String id,
            @Valid @RequestBody UpdateOrderPayload payload) {
        return service.updateStatus(id, UUID.fromString(jwt.getSubject()), jwt.getClaimAsString("role"), payload);
    }
}
