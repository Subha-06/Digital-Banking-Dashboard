package com.digitalbank.auth.security;

import com.digitalbank.auth.entity.User;
import io.jsonwebtoken.Claims;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;

class JwtServiceTest {

    private JwtService jwtService;
    private static final String SECRET = "test-secret-key-for-testing-purposes-only-make-it-long-enough";
    private static final String ISSUER = "test-issuer";
    private static final int EXPIRATION_MINUTES = 60;

    @BeforeEach
    void setUp() {
        jwtService = new JwtService(SECRET, ISSUER, EXPIRATION_MINUTES);
    }

    @Test
    void shouldGenerateValidToken() {
        User user = User.builder()
                .id(UUID.randomUUID())
                .email("test@example.com")
                .fullName("Test User")
                .role(User.Role.USER)
                .build();

        String token = jwtService.generateToken(user);

        assertThat(token).isNotNull();
        assertThat(jwtService.validateToken(token)).isTrue();
    }

    @Test
    void shouldExtractUserIdFromToken() {
        UUID userId = UUID.randomUUID();
        User user = User.builder()
                .id(userId)
                .email("test@example.com")
                .fullName("Test User")
                .role(User.Role.USER)
                .build();

        String token = jwtService.generateToken(user);
        UUID extractedId = jwtService.getUserIdFromToken(token);

        assertThat(extractedId).isEqualTo(userId);
    }

    @Test
    void shouldExtractEmailFromToken() {
        String email = "test@example.com";
        User user = User.builder()
                .id(UUID.randomUUID())
                .email(email)
                .fullName("Test User")
                .role(User.Role.USER)
                .build();

        String token = jwtService.generateToken(user);
        String extractedEmail = jwtService.getEmailFromToken(token);

        assertThat(extractedEmail).isEqualTo(email);
    }

    @Test
    void shouldIncludeRolesInToken() {
        User user = User.builder()
                .id(UUID.randomUUID())
                .email("admin@example.com")
                .fullName("Admin User")
                .role(User.Role.ADMIN)
                .build();

        String token = jwtService.generateToken(user);
        Claims claims = jwtService.parseToken(token);

        assertThat(claims.get("roles")).isNotNull();
    }

    @Test
    void shouldRejectInvalidToken() {
        assertThat(jwtService.validateToken("invalid-token")).isFalse();
    }

    @Test
    void shouldRejectNullToken() {
        assertThat(jwtService.validateToken(null)).isFalse();
    }
}
