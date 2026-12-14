package com.agriscan.auth;

import com.agriscan.users.User;
import com.agriscan.users.UserRepository;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.time.Instant;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AuthService {
    private final UserRepository users;
    private final PasswordEncoder passwords;
    private final JwtEncoder jwtEncoder;
    private final JwtDecoder jwtDecoder;

    public AuthService(UserRepository users, PasswordEncoder passwords, JwtEncoder jwtEncoder,
                       @Qualifier("tokenJwtDecoder") JwtDecoder jwtDecoder) {
        this.users = users; this.passwords = passwords;
        this.jwtEncoder = jwtEncoder; this.jwtDecoder = jwtDecoder;
    }

    @Transactional
    public Map<String, Object> register(AuthPayloads.Register payload) {
        if (users.findByEmailIgnoreCase(payload.email()).isPresent()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Email này đã được sử dụng!");
        }
        String email = payload.email().toLowerCase().trim();
        users.save(new User(email, payload.fullName(), passwords.encode(payload.password())));
        return Map.of("message", "Tạo tài khoản thành công! Vui lòng đăng nhập.", "email", email);
    }

    @Transactional
    public Map<String, Object> login(AuthPayloads.Login payload) {
        User user = users.findByEmailIgnoreCase(payload.email())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Sai email hoặc mật khẩu!"));
        if (!passwords.matches(payload.password(), user.getPasswordHash())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Sai email hoặc mật khẩu!");
        }
        return issueTokens(user);
    }

    @Transactional(readOnly = true)
    public Map<String, Object> profile(UUID userId) {
        return userMap(findUser(userId));
    }

    @Transactional
    public Map<String, Object> refresh(String token) {
        try {
            Jwt decoded = jwtDecoder.decode(token);
            if (!"refresh".equals(decoded.getClaimAsString("tokenType"))) throw new IllegalArgumentException();
            UUID userId = UUID.fromString(decoded.getSubject());
            User user = findUser(userId);
            if (user.getRefreshTokenHash() == null || !MessageDigest.isEqual(
                    user.getRefreshTokenHash().getBytes(StandardCharsets.UTF_8),
                    hash(token).getBytes(StandardCharsets.UTF_8))) throw new IllegalArgumentException();
            return issueTokens(user);
        } catch (RuntimeException exception) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại!");
        }
    }

    @Transactional
    public Map<String, Object> logout(UUID userId) {
        User user = findUser(userId);
        user.setRefreshTokenHash(null);
        return Map.of("message", "Đăng xuất thành công!");
    }

    @Transactional
    public Map<String, Object> setPassword(UUID userId, String password) {
        User user = findUser(userId);
        user.setPasswordHash(passwords.encode(password));
        return Map.of("message", "Thiết lập mật khẩu thành công!");
    }

    private Map<String, Object> issueTokens(User user) {
        Instant now = Instant.now();
        String access = token(user, now, now.plusSeconds(900), "access");
        String refresh = token(user, now, now.plusSeconds(604800), "refresh");
        user.setRefreshTokenHash(hash(refresh));
        Map<String, Object> response = new HashMap<>();
        response.put("user", userMap(user));
        response.put("accessToken", access);
        response.put("refreshToken", refresh);
        return response;
    }

    private String token(User user, Instant issuedAt, Instant expiresAt, String type) {
        JwtClaimsSet claims = JwtClaimsSet.builder()
                .issuer("agri-scan")
                .issuedAt(issuedAt)
                .expiresAt(expiresAt)
                .subject(user.getId().toString())
                .claim("email", user.getEmail())
                .claim("role", user.getRole().name())
                .claim("tokenType", type)
                .build();
        return jwtEncoder.encode(JwtEncoderParameters.from(
                JwsHeader.with(MacAlgorithm.HS256).build(), claims)).getTokenValue();
    }

    private User findUser(UUID id) {
        return users.findById(id).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Người dùng không tồn tại"));
    }

    private Map<String, Object> userMap(User user) {
        Map<String, Object> map = new HashMap<>();
        map.put("id", user.getId().toString());
        map.put("email", user.getEmail());
        map.put("fullName", user.getFullName());
        map.put("role", user.getRole().name());
        map.put("plan", user.getPlan().name());
        map.put("planExpiresAt", user.getPlanExpiresAt());
        map.put("dailyImageCount", user.getDailyImageCount());
        map.put("dailyPromptCount", user.getDailyPromptCount());
        map.put("createdAt", user.getCreatedAt());
        map.put("updatedAt", user.getUpdatedAt());
        map.put("isPasswordSet", true);
        map.put("lastResetDate", user.getLastResetDate());
        map.put("authProviders", new String[]{"local"});
        return map;
    }

    private String hash(String value) {
        try {
            byte[] digest = MessageDigest.getInstance("SHA-256").digest(value.getBytes(StandardCharsets.UTF_8));
            return java.util.HexFormat.of().formatHex(digest);
        } catch (NoSuchAlgorithmException exception) {
            throw new IllegalStateException(exception);
        }
    }
}
