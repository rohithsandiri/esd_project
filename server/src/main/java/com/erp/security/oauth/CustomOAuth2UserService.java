package com.erp.security.oauth;

import com.erp.domain.User;
import com.erp.repo.UserRepository;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.oauth2.client.userinfo.DefaultOAuth2UserService;
import org.springframework.security.oauth2.client.userinfo.OAuth2UserRequest;
import org.springframework.security.oauth2.core.OAuth2Error;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.user.DefaultOAuth2User;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;

@Service
public class CustomOAuth2UserService extends DefaultOAuth2UserService {
    private final UserRepository userRepository;

    public CustomOAuth2UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    @Transactional
    public OAuth2User loadUser(OAuth2UserRequest userRequest) throws OAuth2AuthenticationException {
        OAuth2User oAuth2User = super.loadUser(userRequest);
        Map<String, Object> attributes = oAuth2User.getAttributes();

        String email = (String) attributes.get("email");
        String name = (String) attributes.getOrDefault("name", email);
        String picture = (String) attributes.getOrDefault("picture", null);
        String provider = userRequest.getClientRegistration().getRegistrationId().toUpperCase();

        if (email == null || email.isBlank()) {
            throw new OAuth2AuthenticationException(
                new OAuth2Error("invalid_email", "Email not present in OAuth2 profile", null)
            );
        }

        // Check if user exists in app_user table
        User user = userRepository.findByEmail(email).orElse(null);
        if (user == null) {
            throw new OAuth2AuthenticationException(
                new OAuth2Error("unauthorized_user", "User not authorized for access", null)
            );
        }

        // Update user details
        user.setName(name);
        user.setPictureUrl(picture);
        user.setProvider(provider);
        user = userRepository.save(user);

        // Return user with USER role
        return new DefaultOAuth2User(
            List.of(new SimpleGrantedAuthority("ROLE_USER")), 
            attributes, 
            "email"
        );
    }
}