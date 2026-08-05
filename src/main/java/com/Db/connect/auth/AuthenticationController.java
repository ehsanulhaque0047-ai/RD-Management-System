 package com.Db.connect.auth;

import org.springframework.beans.factory.annotation.Autowired;
import com.Db.connect.authuser.jwt.JwtService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.Db.connect.authuser.dto.LoginRequest;
import com.Db.connect.authuser.dto.LoginResponse;

@RestController
@RequestMapping("/auth")
public class AuthenticationController {
	@Autowired
	private AuthenticationManager authenticationManager;
	@Autowired
	private JwtService jwtService;
	@PostMapping("/login")
	public LoginResponse login(@RequestBody LoginRequest request) {

	    authenticationManager.authenticate(
	            new UsernamePasswordAuthenticationToken(
	                    request.getUsername(),
	                    request.getPassword()
	            )
	    );

	    String token = jwtService.generateToken(request.getUsername());

	    return new LoginResponse(token);
	}
	}
