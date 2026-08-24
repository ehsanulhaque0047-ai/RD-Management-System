 package com.Db.connect.auth;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.Db.connect.authuser.dto.LoginRequest;
import com.Db.connect.authuser.dto.LoginResponse;
import com.Db.connect.authuser.jwt.JwtService;

@RestController
@RequestMapping("/auth")
public class AuthenticationController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtService jwtService;

    @PostMapping("/login")
    public LoginResponse login(@RequestBody LoginRequest request) {

        // 1. Authenticate username and password
        Authentication authentication =
                authenticationManager.authenticate(
                        new UsernamePasswordAuthenticationToken(
                                request.getUsername(),
                                request.getPassword()
                        )
                );

        // 2. Get role from authenticated user
        String authority = authentication.getAuthorities()
                .iterator()
                .next()
                .getAuthority();

        // 3. Convert ROLE_USER → USER
        //    Convert ROLE_ADMIN → ADMIN
        String role = authority.replace("ROLE_", "");

        // 4. Create JWT containing username + role
        String token = jwtService.generateToken(
                request.getUsername(),
                role
        );

        // 5. Send JWT to React
        return new LoginResponse(token);
    }
}