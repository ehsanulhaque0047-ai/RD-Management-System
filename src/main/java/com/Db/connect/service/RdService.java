package com.Db.connect.service;
import java.time.LocalDate;
import java.util.List;
 
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.Db.connect.Dto.RdUserPassbookDTO;
import com.Db.connect.JPARepository.PrdRepo;
import com.Db.connect.JPARepository.RdRepo;
import com.Db.connect.Rd_user.Rdusers;

@Service
public class RdService {

	
	private static final Logger logger =
	        LoggerFactory.getLogger(RdService.class);
    @Autowired
    private RdRepo repo;

    @Autowired
    private PrdRepo prdRepo;
    

    // Save RD user
    public Rdusers saveUser(Rdusers user) {

        logger.info("Received request to create RD account for {}", user.getName());

        user.setRddate(LocalDate.now());

        if (user.getAgree() == null || !user.getAgree()) {

            logger.warn("Agreement not accepted by {}", user.getName());

            throw new RuntimeException(
                    "Please accept the agreement before opening an RD account.");
        }

        Rdusers savedUser = repo.save(user);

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
    public void deleteById(Integer rid) {
        repo.deleteById(rid);
    }

    public List<Rdusers> getAllUsers() {
        return repo.getAllUsers();
    }

    public List<RdUserPassbookDTO> getPassbookDetails() {
        return prdRepo.getPassbookDetails();
    }
}