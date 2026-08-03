 package com.Db.connect.authuser.service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.Db.connect.JPARepository.RdRepo;
import com.Db.connect.Rd_user.Rdusers;
import com.Db.connect.authuser.dto.RegisterRequest;
import com.Db.connect.authuser.entity.AppUser;
import com.Db.connect.authuser.entity.Role;
import com.Db.connect.authuser.repository.AppUserRepository;

@Service
public class AuthService {

    @Autowired
    private AppUserRepository appUserRepository;

   // @Autowired
  //  private RdRepo rdRepo;
    @Autowired
    private PasswordEncoder passwordEncoder;

  //  public void register(RegisterRequest request){

   //     Optional<AppUser> existingUser =
    //            appUserRepository.findByUsername(request.getUsername());

   //     if(existingUser.isPresent()){
  //          throw new RuntimeException("Username already exists");
     //   }

       
 

     //   AppUser appUser = new AppUser();

    //    appUser.setUsername(request.getUsername());
      //  appUser.setPassword(request.getPassword());   // BCrypt next class
   //     appUser.setPassword(
   //             passwordEncoder.encode(
         //               request.getPassword()));
  //      appUser.setRole(Role.USER);
    
  //      appUserRepository.save(appUser);

    }
    

//}