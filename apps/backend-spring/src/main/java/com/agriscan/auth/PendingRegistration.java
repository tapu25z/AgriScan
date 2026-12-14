package com.agriscan.auth;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.Instant;

@Entity
@Table(name = "pending_registrations")
public class PendingRegistration {
    @Id
    @Column(length = 320)
    private String email;
    @Column(name = "full_name", nullable = false, length = 100)
    private String fullName;
    @Column(name = "password_hash", nullable = false, length = 100)
    private String passwordHash;
    @Column(name = "otp_hash", nullable = false, length = 64)
    private String otpHash;
    @Column(name = "expires_at", nullable = false)
    private Instant expiresAt;
    @Column(nullable = false)
    private int attempts;
    @Column(name = "locked_until")
    private Instant lockedUntil;

    protected PendingRegistration() {}
    public PendingRegistration(String email, String fullName, String passwordHash, String otpHash, Instant expiresAt) {
        this.email = email.toLowerCase().trim(); this.fullName = fullName; this.passwordHash = passwordHash;
        this.otpHash = otpHash; this.expiresAt = expiresAt; this.attempts = 0;
    }
    public String getEmail() { return email; }
    public String getFullName() { return fullName; }
    public String getPasswordHash() { return passwordHash; }
    public String getOtpHash() { return otpHash; }
    public Instant getExpiresAt() { return expiresAt; }
    public int getAttempts() { return attempts; }
    public Instant getLockedUntil() { return lockedUntil; }
    public void restart(String fullName, String passwordHash, String otpHash, Instant expiresAt) {
        this.fullName = fullName; this.passwordHash = passwordHash; this.otpHash = otpHash;
        this.expiresAt = expiresAt; this.attempts = 0; this.lockedUntil = null;
    }
    public void recordFailedAttempt() {
        this.attempts += 1;
        if (this.attempts >= 5) this.lockedUntil = Instant.now().plusSeconds(30 * 60);
    }
}
