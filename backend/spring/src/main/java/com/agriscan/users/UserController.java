package com.agriscan.users;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Map;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/users")
public class UserController {
    private final UserRepository users;
    public UserController(UserRepository users) { this.users = users; }

    @PostMapping("/upgrade")
    @Transactional
    public Map<String, Object> upgrade(@AuthenticationPrincipal Jwt jwt, @RequestBody Map<String, String> payload) {
        Plan plan;
        try { plan = Plan.valueOf(payload.getOrDefault("plan", "").toUpperCase()); }
        catch (IllegalArgumentException exception) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Gói phải là PREMIUM hoặc VIP.");
        }
        if (plan == Plan.FREE) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Gói nâng cấp không hợp lệ");
        User user = users.findById(UUID.fromString(jwt.getSubject()))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Người dùng không tồn tại"));
        Instant expiresAt = Instant.now().plus(30, ChronoUnit.DAYS);
        user.setPlan(plan);
        user.setPlanExpiresAt(expiresAt);
        return Map.of("message", "Nâng cấp gói " + plan + " thành công!", "plan", plan, "expiresAt", expiresAt);
    }
}
