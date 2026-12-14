package com.agriscan.auth;

import jakarta.validation.Valid;
import java.util.Map;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final AuthService service;
    public AuthController(AuthService service) { this.service = service; }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Object> register(@Valid @RequestBody AuthPayloads.Register payload) { return service.register(payload); }

    @PostMapping("/register/verify")
    public Map<String, Object> verifyRegistration(@Valid @RequestBody AuthPayloads.EmailOtp payload) {
        return service.verifyRegistration(payload.email(), payload.otp());
    }

    @PostMapping("/register/resend")
    public Map<String, Object> resendRegistration(@Valid @RequestBody AuthPayloads.EmailRequest payload) {
        return service.resendRegistration(payload.email());
    }

    @PostMapping("/login")
    public Map<String, Object> login(@Valid @RequestBody AuthPayloads.Login payload) { return service.login(payload); }

    @GetMapping("/profile")
    public Map<String, Object> profile(@AuthenticationPrincipal Jwt jwt) { return service.profile(UUID.fromString(jwt.getSubject())); }

    @PostMapping("/logout")
    public Map<String, Object> logout(@AuthenticationPrincipal Jwt jwt) { return service.logout(UUID.fromString(jwt.getSubject())); }

    @PostMapping("/refresh")
    public Map<String, Object> refresh(@Valid @RequestBody AuthPayloads.Refresh payload) { return service.refresh(payload.refreshToken()); }

    @PostMapping("/set-password")
    public Map<String, Object> setPassword(@AuthenticationPrincipal Jwt jwt,
                                           @Valid @RequestBody AuthPayloads.SetPassword payload) {
        return service.setPassword(UUID.fromString(jwt.getSubject()), payload.newPassword());
    }
}
