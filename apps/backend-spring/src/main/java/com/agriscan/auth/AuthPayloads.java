package com.agriscan.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import jakarta.validation.constraints.Pattern;

public final class AuthPayloads {
    private AuthPayloads() {}
    public record Register(@NotBlank @Size(min = 2, max = 50) String fullName,
                          @NotBlank @Email String email,
                          @NotBlank @Size(min = 8, max = 100)
                          @Pattern(regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^A-Za-z0-9]).+$") String password) {}
    public record Login(@NotBlank @Email String email, @NotBlank String password) {}
    public record Refresh(@NotBlank String refreshToken) {}
    public record SetPassword(@NotBlank @Size(min = 8, max = 100) String newPassword) {}
    public record EmailOtp(@NotBlank @Email String email, @NotBlank @Size(min = 6, max = 6) String otp) {}
    public record EmailRequest(@NotBlank @Email String email) {}
}
