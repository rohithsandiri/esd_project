package com.erp.auth.dto;

import jakarta.validation.constraints.NotBlank;

public class GoogleLoginRequest {

    @NotBlank
    private String credential; // Google ID token from GIS

    // No-args constructor
    public GoogleLoginRequest() {
    }

    // All-args constructor (optional, if needed)
    public GoogleLoginRequest(String credential) {
        this.credential = credential;
    }

    // Getter
    public String getCredential() {
        return credential;
    }

    // Setter
    public void setCredential(String credential) {
        this.credential = credential;
    }
}
