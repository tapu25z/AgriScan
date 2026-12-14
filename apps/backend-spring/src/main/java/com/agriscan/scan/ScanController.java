package com.agriscan.scan;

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
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/scan")
public class ScanController {
    private final ScanService service;
    public ScanController(ScanService service) { this.service = service; }

    @PostMapping(value = "/analyze", consumes = "multipart/form-data")
    @ResponseStatus(HttpStatus.ACCEPTED)
    public Map<String, Object> analyze(@AuthenticationPrincipal Jwt jwt, @RequestPart("image") MultipartFile image) {
        return service.analyze(UUID.fromString(jwt.getSubject()), image);
    }
    @GetMapping("/status/{id}")
    public Map<String, Object> status(@AuthenticationPrincipal Jwt jwt, @PathVariable String id) {
        return service.status(UUID.fromString(jwt.getSubject()), id);
    }
    @GetMapping("/history")
    public Object history(@AuthenticationPrincipal Jwt jwt) { return service.history(UUID.fromString(jwt.getSubject())); }
    @GetMapping("/history/{id}")
    public Map<String, Object> detail(@AuthenticationPrincipal Jwt jwt, @PathVariable String id) {
        return service.detail(UUID.fromString(jwt.getSubject()), id);
    }
    @PatchMapping("/history/{id}/feedback")
    public Map<String, Object> feedback(@AuthenticationPrincipal Jwt jwt, @PathVariable String id,
                                        @RequestBody Map<String, Boolean> body) {
        return service.feedback(UUID.fromString(jwt.getSubject()), id, Boolean.TRUE.equals(body.get("isAccurate")));
    }
    @PostMapping("/guest-chat")
    public Map<String, Object> guestChat(@RequestBody Map<String, String> body) {
        return service.chat(body.get("question"), body.get("label"), "guest_session");
    }
    @PostMapping("/chat")
    public Map<String, Object> chat(@AuthenticationPrincipal Jwt jwt, @RequestBody Map<String, String> body) {
        return service.chat(body.get("question"), body.get("label"), body.get("sessionId"));
    }
}
