 package com.Db.connect.authuser.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class RegisterRequest {

    @NotBlank(message = "Username is required")
    @Size(min = 4, max = 20)
    private String username;

    @NotBlank(message = "Password is required")
    @Size(min = 6)
    private String password;

    private Integer rdUserId;

    public RegisterRequest() {
    }

    public RegisterRequest(String username,
                           String password,
                           Integer rdUserId) {
        this.username = username;
        this.password = password;
        this.rdUserId = rdUserId;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public Integer getRdUserId() {
        return rdUserId;
    }

    public void setRdUserId(Integer rdUserId) {
        this.rdUserId = rdUserId;
    }
}