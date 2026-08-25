 package com.Db.connect.authuser.entity;

import com.Db.connect.Rd_user.Rdusers;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

@Entity
@Table(name = "app_users")
public class AppUser {

    // =========================================
    // PRIMARY KEY
    // =========================================

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    // =========================================
    // USERNAME
    // =========================================

    // Username used for login.
    @NotBlank(message = "Username is required")
    @Size(
        min = 4,
        max = 20,
        message = "Username must be between 4 and 20 characters"
    )
    @Column(nullable = false, unique = true)
    private String username;

    // =========================================
    // PASSWORD
    // =========================================

    // Password is stored as a BCrypt hash.
    @Size(min = 60, max = 100)
    @Column(nullable = false)
    private String password;

    // =========================================
    // ROLE
    // =========================================

    // Database stores ADMIN or USER as text.
    @NotNull(message = "Role is required")
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role;

    // =========================================
    // RD CUSTOMER RELATIONSHIP
    // =========================================

    /*
     * USER can be connected to an RD customer.
     *
     * ADMIN does not need an RD customer.
     *
     * Therefore rid is allowed to be NULL.
     */
    @OneToOne
    @JoinColumn(name = "rid", nullable = true)
    private Rdusers rdUser;

    // =========================================
    // GETTERS & SETTERS
    // =========================================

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

    public Role getRole() {
        return role;
    }

    public void setRole(Role role) {
        this.role = role;
    }

    public Rdusers getRdUser() {
        return rdUser;
    }

    public void setRdUser(Rdusers rdUser) {
        this.rdUser = rdUser;
    }
}
