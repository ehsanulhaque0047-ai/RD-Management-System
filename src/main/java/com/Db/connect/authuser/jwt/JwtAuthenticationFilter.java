package com.Db.connect.authuser.jwt;

import java.io.IOException;

import org.springframework.stereotype.Component;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.web.filter.OncePerRequestFilter;

import com.Db.connect.security.CustomUserDetailsService;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    // Creates/validates JWT tokens.
    private final JwtService jwtService;

    // Loads users and their authorities from the database.
    private final CustomUserDetailsService userDetailsService;

    public JwtAuthenticationFilter(
            JwtService jwtService,
            CustomUserDetailsService userDetailsService) {

        this.jwtService = jwtService;
        this.userDetailsService = userDetailsService;
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain)
            throws ServletException, IOException {

        // Read Authorization header.
        String authHeader = request.getHeader("Authorization");

        System.out.println("AUTH HEADER = " + authHeader);

        // Public requests may not have a JWT.
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            filterChain.doFilter(request, response);
            return;
        }

        // Remove "Bearer " from the header.
        String token = authHeader.substring(7);

        try {

            // Extract username from JWT.
            String username = jwtService.extractUsername(token);

            System.out.println("JWT USERNAME = " + username);

            // Only authenticate when there is no existing authentication.
            if (username != null &&
                    SecurityContextHolder.getContext().getAuthentication() == null) {

                // Load user from database.
                UserDetails userDetails =
                        userDetailsService.loadUserByUsername(username);

                // Validate JWT against the user.
                if (jwtService.isTokenValid(token, userDetails)) {

                    System.out.println("JWT VALID = true");

                    // Create Spring Security authentication.
                    UsernamePasswordAuthenticationToken authentication =
                            new UsernamePasswordAuthenticationToken(
                                    userDetails,
                                    null,
                                    userDetails.getAuthorities());

                    // Attach request details.
                    authentication.setDetails(
                            new WebAuthenticationDetailsSource()
                                    .buildDetails(request));

                    // Store authenticated user in SecurityContext.
                    SecurityContextHolder.getContext()
                            .setAuthentication(authentication);

                } else {
                    System.out.println("JWT VALID = false");
                }
            }

        } catch (Exception e) {

            // Invalid/expired JWT should not stop the application.
            System.out.println("JWT ERROR = " + e.getMessage());
        }

        // Continue through the security filter chain.
        filterChain.doFilter(request, response);
    }
}
