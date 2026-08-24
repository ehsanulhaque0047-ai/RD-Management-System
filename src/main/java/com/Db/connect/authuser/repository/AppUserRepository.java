 package com.Db.connect.authuser.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.Db.connect.Rd_user.Rdusers;
import com.Db.connect.authuser.entity.AppUser;

public interface AppUserRepository
        extends JpaRepository<AppUser, Integer> {

    // Find login user by username
    Optional<AppUser> findByUsername(String username);

    // Find login account connected to an RD customer
    Optional<AppUser> findByRdUser(Rdusers rdUser);
}