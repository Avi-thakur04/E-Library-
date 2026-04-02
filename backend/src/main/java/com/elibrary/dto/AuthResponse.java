package com.elibrary.dto;

import com.elibrary.model.Role;
import lombok.Data;

@Data
public class AuthResponse {
    private String accessToken;
    private String tokenType = "Bearer";
    private Long id;
    private String email;
    private String name;
    private Role role;

    public AuthResponse(String accessToken, Long id, String email, String name, Role role) {
        this.accessToken = accessToken;
        this.id = id;
        this.email = email;
        this.name = name;
        this.role = role;
    }
}
