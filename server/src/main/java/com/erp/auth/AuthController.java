package com.erp.auth;

import com.erp.auth.dto.AuthResponse;
import com.erp.repo.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class AuthController {

    private final UserRepository userRepository;

    public AuthController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping("/api/auth/me")
    public ResponseEntity<AuthResponse> me(Authentication authentication) {
        if (authentication == null || !(authentication.getPrincipal() instanceof OAuth2User oAuth2User)) {
            return ResponseEntity.ok(new AuthResponse(null, null));
        }

        String email = String.valueOf(oAuth2User.getAttributes().get("email"));
        var user = userRepository.findByEmail(email).orElse(null);
        Map<String, String> payload = user == null
                ? Map.of("email", email)
                : Map.of(
                        "email", user.getEmail(),
                        "name", user.getName() == null ? user.getEmail() : user.getName(),
                        "picture", user.getPictureUrl() == null ? "" : user.getPictureUrl(),
                        "role", "EMPLOYEE"
                );
        return ResponseEntity.ok(new AuthResponse(null, payload));
    }
}
