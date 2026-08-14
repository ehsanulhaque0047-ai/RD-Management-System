 package com.Db.connect.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.Db.connect.JPARepository.RdRepo;
import com.Db.connect.Rd_user.Rdusers;
import com.Db.connect.authuser.entity.AppUser;
import com.Db.connect.authuser.entity.Role;
import com.Db.connect.authuser.repository.AppUserRepository;

@Configuration
public class AdminDataInitializer {

    @Bean
    CommandLineRunner createAdmin(
            AppUserRepository appUserRepository,
            RdRepo rdRepo,
            PasswordEncoder passwordEncoder) {

        return args -> {

            AppUser admin;

            var existingAdmin =
                    appUserRepository.findByUsername("admin");

            if (existingAdmin.isPresent()) {

                // Admin already exists
                admin = existingAdmin.get();

                admin.setRole(Role.ADMIN);
                admin.setPassword(
                        passwordEncoder.encode("Admin@123")
                );

                appUserRepository.save(admin);

                System.out.println("=================================");
                System.out.println("ADMIN UPDATED");
                System.out.println("Username: admin");
                System.out.println("Password: Admin@123");
                System.out.println("Role: ADMIN");
                System.out.println("=================================");

            } else {

                // Create new admin
                Rdusers rdUser = rdRepo.findAll()
                        .stream()
                        .findFirst()
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "No RD customer found"
                                ));

                admin = new AppUser();

                admin.setUsername("admin");

                admin.setPassword(
                        passwordEncoder.encode("Admin@123")
                );

                admin.setRole(Role.ADMIN);

                admin.setRdUser(rdUser);

                appUserRepository.save(admin);

                System.out.println("=================================");
                System.out.println("ADMIN CREATED");
                System.out.println("Username: admin");
                System.out.println("Password: Admin@123");
                System.out.println("Role: ADMIN");
                System.out.println("=================================");
            }
        };
    }
}