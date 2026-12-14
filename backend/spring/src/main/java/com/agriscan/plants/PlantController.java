package com.agriscan.plants;

import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/plants")
public class PlantController {
    private final PlantService service;
    public PlantController(PlantService service) { this.service = service; }
    @GetMapping public List<Map<String, Object>> list() { return service.list(); }
    @GetMapping("/{id}") public Map<String, Object> get(@PathVariable String id) { return service.get(id); }
    @PostMapping("/contribute")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> contribute(@AuthenticationPrincipal Jwt jwt, @Valid @RequestBody PlantPayload payload) {
        return service.contribute(payload);
    }
}
