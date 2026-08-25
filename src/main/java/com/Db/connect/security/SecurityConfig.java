package com.Db.connect.security;

import java.util.Arrays;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import com.Db.connect.authuser.jwt.JwtAuthenticationFilter;

@Configuration
public class SecurityConfig {

    // JWT filter used to read and validate Bearer tokens.
    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    public SecurityConfig(JwtAuthenticationFilter jwtAuthenticationFilter) {
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

    @Bean
    SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http
                // REST API + JWT: CSRF is not needed.
                .csrf(csrf -> csrf.disable())

                // Enable CORS using the configuration below.
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))

                // JWT authentication is stateless.
                .sessionManagement(session ->
                        session.sessionCreationPolicy(
                                SessionCreationPolicy.STATELESS
                        )
                )

                // =========================================
                // AUTHORIZATION
                // =========================================
                .authorizeHttpRequests(auth -> auth

                        // Allow browser CORS preflight requests.
                        .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()

                        // Public authentication endpoints.
                        .requestMatchers("/auth/**").permitAll()

                        // Public RD save endpoint.
                        .requestMatchers("/save").permitAll()

                        // Public Swagger endpoints.
                        .requestMatchers(
                                "/swagger-ui/**",
                                "/swagger-ui.html",
                                "/v3/api-docs/**",
                                "/swagger-resources/**",
                                "/webjars/**"
                        ).permitAll()

                        // ADMIN-only endpoints.
                        .requestMatchers(
                                "/data",
                                "/all",
                                "/update/**",
                                "/delete/**",
                                "/admin/**"
                        ).hasRole("ADMIN")

                        // USER and ADMIN can access customer endpoints.
                        .requestMatchers("/customer/**")
                        .hasAnyRole("USER", "ADMIN")

                        // Everything else requires authentication.
                        .anyRequest().authenticated()
                )

                // Run JWT authentication before username/password filter.
                .addFilterBefore(
                        jwtAuthenticationFilter,
                        UsernamePasswordAuthenticationFilter.class
                );

        return http.build();
    }

    // =========================================
    // CORS CONFIGURATION
    // =========================================
    /*
     * Frontend:
     * https://rd-management-system-1.onrender.com
     *
     * Backend:
     * https://rd-management-system.onrender.com
     *
     * Because these are different origins, the backend
     * must explicitly allow the frontend origin.
     */
    @Bean
    CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration = new CorsConfiguration();

        // Allow the deployed React frontend.
        configuration.setAllowedOrigins(Arrays.asList(
                "https://rd-management-system-1.onrender.com"
        ));

        // HTTP methods used by the frontend.
        configuration.setAllowedMethods(Arrays.asList(
                "GET",
                "POST",
                "PUT",
                "DELETE",
                "PATCH",
                "OPTIONS"
        ));

        // Headers used by Axios and JWT.
        configuration.setAllowedHeaders(Arrays.asList(
                "Authorization",
                "Content-Type",
                "Accept"
        ));

        // JWT is sent in Authorization header, not cookies.
        configuration.setAllowCredentials(false);

        // Apply CORS rules to every endpoint.
        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/**", configuration);

        return source;
    }

    // =========================================
    // PASSWORD ENCODER
    // =========================================

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    // =========================================
    // AUTHENTICATION MANAGER
    // =========================================

    @Bean
    public AuthenticationManager authenticationManager(
            AuthenticationConfiguration configuration)
            throws Exception {

        return configuration.getAuthenticationManager();
    }
}
