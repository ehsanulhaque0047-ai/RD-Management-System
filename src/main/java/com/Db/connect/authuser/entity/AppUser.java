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
	
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id; 
    
	@NotBlank(message = "Username is required")
	@Size(min = 4, max = 20, message = "Username must be between 4 and 20 characters")
	@Column(nullable = false, unique = true)
	private String username;
	
	@Size(min = 60, max = 100)
	@Column(nullable = false)
	private String password;
	
	

@NotNull(message = "Role is required")
@Enumerated(EnumType.STRING)
@Column(nullable = false)
private Role role;
	
	

@NotNull(message = "RD User is required")
@OneToOne
@JoinColumn(name = "rid")
private Rdusers rdUser;
	
	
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