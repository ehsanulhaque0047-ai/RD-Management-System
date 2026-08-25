package com.Db.connect.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.Db.connect.authuser.entity.AppUser;
import com.Db.connect.authuser.entity.Role;
import com.Db.connect.authuser.repository.AppUserRepository;

@Configuration
public class AdminDataInitializer {

    @Bean
    CommandLineRunner createAdmin(
            AppUserRepository appUserRepository,
            PasswordEncoder passwordEncoder) {

        return args -> {

            /*
             * Check whether an ADMIN user already exists.
             *
             * If admin exists:
             * - Update its role to ADMIN
             * - Update its password
             *
             * If admin does not exist:
             * - Create a new ADMIN
             */
            var existingAdmin =
                    appUserRepository.findByUsername("admin");

            AppUser admin;

            // =====================================================
            // ADMIN ALREADY EXISTS
            // =====================================================
            if (existingAdmin.isPresent()) {

                admin = existingAdmin.get();

                // Make sure the user has ADMIN role
                admin.setRole(Role.ADMIN);

                // Set/refresh the encrypted admin password
                admin.setPassword(
                        passwordEncoder.encode("Admin@123")
                );

                /*
                 * ADMIN does NOT need an RD customer.
                 *
                 * Therefore we do NOT set rdUser here.
                 */
                admin.setRdUser(null);

                // Save the updated ADMIN
                appUserRepository.save(admin);

                System.out.println("=================================");
                System.out.println("ADMIN UPDATED");
                System.out.println("Username: admin");
                System.out.println("Password: Admin@123");
                System.out.println("Role: ADMIN");
                System.out.println("=================================");

            }

            // =====================================================
            // ADMIN DOES NOT EXIST
            // =====================================================
            else {

                // Create a new AppUser object
                admin = new AppUser();

                // Set ADMIN username
                admin.setUsername("admin");

                /*
                 * PasswordEncoder converts the plain password
                 * into a secure encrypted password before storing it.
                 */
                admin.setPassword(
                        passwordEncoder.encode("Admin@123")
                );

                // Give this user ADMIN role
                admin.setRole(Role.ADMIN);

                /*
                 * ADMIN is not an RD customer.
                 *
                 * Therefore rdUser remains null.
                 *
                 * This allows the application to start even when
                 * the Render PostgreSQL database is completely empty.
                 */
                admin.setRdUser(null);

                // Save ADMIN into app_users table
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