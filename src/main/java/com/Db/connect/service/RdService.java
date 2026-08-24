package com.Db.connect.service;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.Db.connect.Dto.RdUserPassbookDTO;
import com.Db.connect.Dto.RegisterCustomerRequest;
import com.Db.connect.JPARepository.PrdRepo;
import com.Db.connect.JPARepository.RdRepo;
import com.Db.connect.Rd_user.Rdusers;
import com.Db.connect.authuser.entity.AppUser;
import com.Db.connect.authuser.entity.Role;
import com.Db.connect.authuser.repository.AppUserRepository;

import jakarta.transaction.Transactional;

@Service
public class RdService {

	
	private static final Logger logger =
	        LoggerFactory.getLogger(RdService.class);
    @Autowired
    private RdRepo repo;

    @Autowired
    private PrdRepo prdRepo;
    
    @Autowired
    private AppUserRepository appUserRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Autowired
    private PassbookService passbookService;

    // Save RD user
    @Transactional
    public Rdusers saveUser(RegisterCustomerRequest request) {
    	Rdusers user = new Rdusers();

        // Validate Password & Confirm Password
        if (!request.getPassword().equals(request.getConfirmPassword())) {
            throw new RuntimeException("Password and Confirm Password do not match");
        }
    	Optional<AppUser> existingUser =
    	        appUserRepository.findByUsername(request.getUsername());

    	if (existingUser.isPresent()) {
    	    throw new RuntimeException("Username already exists");
    	    
    	}
    	user.setName(request.getName());
    	user.setAddr(request.getAddr());
    	user.setMob(request.getMob());
    	user.setDob(request.getDob());
    	user.setGender(request.getGender());
    	user.setRdAmount(request.getRdAmount());
    	user.setOccupation(request.getOccupation());
    	user.setAccno(request.getAccno());
    	user.setAdharno(request.getAdharno());
    	user.setPanno(request.getPanno());
    	user.setNomineeName(request.getNomineeName());
    	user.setNomineeAdharno(request.getNomineeAdharno());
    	user.setNpanno(request.getNpanno());
    	user.setNaddr(request.getNaddr());
    	user.setAgree(request.getAgree());

    	user.setRddate(LocalDate.now());
    	
    	

        logger.info("Received request to create RD account for {}", user.getName());

        user.setRddate(LocalDate.now());

        if (user.getAgree() == null || !user.getAgree()) {

            logger.warn("Agreement not accepted by {}", user.getName());

            throw new RuntimeException(
                    "Please accept the agreement before opening an RD account.");
        }

        Rdusers savedUser = repo.save(user);
        
        AppUser appUser = new AppUser();
        
        

        appUser.setUsername(request.getUsername());

        appUser.setPassword(
                passwordEncoder.encode(request.getPassword())
        );

        appUser.setRole(Role.USER);

        appUser.setRdUser(savedUser);

        appUserRepository.save(appUser);
        
     // NOW create first installment
        passbookService.createFirstInstallment(savedUser);

        logger.info("RD account created successfully. RID={}", savedUser.getRid());

        return savedUser;
    }

    // ⭐ ADD THIS METHOD
    public Rdusers updateUser(Integer rid, Rdusers user) {

        Rdusers existing = repo.findById(rid)
                .orElseThrow(() -> new RuntimeException("RD User Not Found"));

        existing.setName(user.getName());
        existing.setAddr(user.getAddr());
        existing.setMob(user.getMob());
        existing.setDob(user.getDob());
        existing.setGender(user.getGender());

        // Don't change opening date automatically
        existing.setOccupation(user.getOccupation());
        existing.setAccno(user.getAccno());
        existing.setAdharno(user.getAdharno());
        existing.setPanno(user.getPanno());
        existing.setNomineeName(user.getNomineeName());
        existing.setNomineeAdharno(user.getNomineeAdharno());

        // Monthly RD amount can be updated only if your business allows it
        existing.setRdAmount(user.getRdAmount());

        // Agreement generally shouldn't change after account creation
        // existing.setAgree(user.getAgree());

        return repo.save(existing);
    }

    // Get all RD users
    public List<Rdusers> findAll() {
        return repo.findAll();
    }

    // Delete RD user
    @Transactional
    public void deleteById(Integer rid) {

        // =========================================
        // STEP 1 - FIND CUSTOMER
        // =========================================

        Rdusers user = repo.findById(rid)
                .orElseThrow(() ->
                        new RuntimeException(
                                "RD User Not Found with RID: " + rid));


        // =========================================
        // STEP 2 - DELETE PASSBOOK RECORDS
        // =========================================

        // Find all installments belonging to this customer
        List<com.Db.connect.Rd_user.Rdpassbooks> passbooks =
                prdRepo.findByRduser(user);

        // Delete all passbook records first
        prdRepo.deleteAll(passbooks);


        // =========================================
        // STEP 3 - DELETE APP USER / LOGIN ACCOUNT
        // =========================================

        // Find the login account connected to this RD customer
        Optional<AppUser> appUser =
                appUserRepository.findByRdUser(user);

        // Delete login account if it exists
        if (appUser.isPresent()) {

            appUserRepository.delete(appUser.get());
        }


        // =========================================
        // STEP 4 - DELETE RD CUSTOMER
        // =========================================

        repo.delete(user);


        // =========================================
        // DELETE CONFIRMATION
        // =========================================

        logger.info(
                "RD customer deleted successfully. RID={}",
                rid
        );
    }

    public List<Rdusers> getAllUsers() {
        return repo.getAllUsers();
    }

    public List<RdUserPassbookDTO> getPassbookDetails() {
        return prdRepo.getPassbookDetails();
    }
    public Rdusers getMyRdDetails(String username) {

        AppUser appUser = appUserRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return appUser.getRdUser();
    }
}