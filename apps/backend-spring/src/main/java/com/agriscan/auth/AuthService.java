package com.agriscan.auth;

import com.agriscan.users.User;
import com.agriscan.users.UserRepository;
import java.security.SecureRandom;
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
import org.springframework.beans.factory.annotation.Value;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Service
public class AuthService {
    private static final Logger log = LoggerFactory.getLogger(AuthService.class);
    private static final SecureRandom random = new SecureRandom();
    private final UserRepository users;
    private final PendingRegistrationRepository pendingRegistrations;
    private final PasswordEncoder passwords;
    private final JwtEncoder jwtEncoder;
    private final JwtDecoder jwtDecoder;
    private final boolean logOtp;

    public AuthService(UserRepository users, PendingRegistrationRepository pendingRegistrations,
                       PasswordEncoder passwords, JwtEncoder jwtEncoder,
                       @Qualifier("tokenJwtDecoder") JwtDecoder jwtDecoder,
                       @Value("${app.auth.log-otp:true}") boolean logOtp) {
        this.users = users; this.pendingRegistrations = pendingRegistrations; this.passwords = passwords;
        this.jwtEncoder = jwtEncoder; this.jwtDecoder = jwtDecoder; this.logOtp = logOtp;
    }

    @Transactional
    public Map<String, Object> register(AuthPayloads.Register payload) {
        if (users.findByEmailIgnoreCase(payload.email()).isPresent()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Email này đã được sử dụng!");
        }
        String email = payload.email().toLowerCase().trim();
        PendingRegistration previous = pendingRegistrations.findByEmailIgnoreCase(email).orElse(null);
        if (previous != null && previous.getLockedUntil() != null && previous.getLockedUntil().isAfter(Instant.now())) {
            throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS, "Email bị tạm khóa 30 phút do nhập sai OTP quá nhiều lần.");
        }
        String otp = String.format("%06d", random.nextInt(1_000_000));
        String passwordHash = passwords.encode(payload.password());
        PendingRegistration pending;
        if (previous == null) {
            pending = new PendingRegistration(email, payload.fullName(), passwordHash,
                    hash(otp), Instant.now().plusSeconds(300));
        } else {
            previous.restart(payload.fullName(), passwordHash, hash(otp), Instant.now().plusSeconds(300));
            pending = previous;
        }
        pendingRegistrations.save(pending);
        if (logOtp) log.warn("Local registration OTP for {}: {}", email, otp);
        return Map.of("message", "Mã OTP xác thực đã được gửi đến email của bạn!", "email", email);
    }

    @Transactional(noRollbackFor = ResponseStatusException.class)
    public Map<String, Object> verifyRegistration(String emailInput, String otp) {
        String email = emailInput.toLowerCase().trim();
        PendingRegistration pending = pendingRegistrations.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Phiên đăng ký đã hết hạn hoặc không tồn tại."));
        if (pending.getLockedUntil() != null && pending.getLockedUntil().isAfter(Instant.now())) {
            throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS, "Email bị tạm khóa 30 phút do nhập sai OTP quá nhiều lần.");
        }
        if (pending.getExpiresAt().isBefore(Instant.now())) {
            pendingRegistrations.delete(pending);
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Mã OTP đã hết hạn. Vui lòng đăng ký lại.");
        }
        if (!MessageDigest.isEqual(pending.getOtpHash().getBytes(StandardCharsets.UTF_8), hash(otp).getBytes(StandardCharsets.UTF_8))) {
            pending.recordFailedAttempt();
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Mã OTP không chính xác.");
        }
        if (users.findByEmailIgnoreCase(email).isPresent()) {
            pendingRegistrations.delete(pending);
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Email này đã được sử dụng!");
        }
        users.save(new User(email, pending.getFullName(), pending.getPasswordHash()));
        pendingRegistrations.delete(pending);
        return Map.of("message", "Xác thực thành công! Tài khoản đã được tạo, vui lòng đăng nhập.");
    }

    @Transactional
    public Map<String, Object> resendRegistration(String emailInput) {
        String email = emailInput.toLowerCase().trim();
        PendingRegistration pending = pendingRegistrations.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Không tìm thấy phiên đăng ký. Vui lòng đăng ký lại."));
        if (pending.getLockedUntil() != null && pending.getLockedUntil().isAfter(Instant.now())) {
            throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS, "Email bị tạm khóa 30 phút do nhập sai OTP quá nhiều lần.");
        }
        String otp = String.format("%06d", random.nextInt(1_000_000));
        pending.restart(pending.getFullName(), pending.getPasswordHash(), hash(otp), Instant.now().plusSeconds(300));
        if (logOtp) log.warn("Local registration OTP for {}: {}", email, otp);
        return Map.of("message", "Mã OTP mới đã được gửi đến email của bạn!");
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
