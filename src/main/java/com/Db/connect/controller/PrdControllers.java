 package com.Db.connect.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.Db.connect.Dto.RdUserPassbookDTO;
import com.Db.connect.JPARepository.PrdRepo;
import com.Db.connect.JPARepository.RdRepo;
import com.Db.connect.Rd_user.Rdpassbooks;
import com.Db.connect.Rd_user.Rdusers;
import com.Db.connect.service.RdService;

import jakarta.validation.Valid;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class PrdControllers {

    @Autowired
    private PrdRepo prepo;

    @Autowired
    private RdRepo rdRepo;
    
    @Autowired
    private RdService service;

    // Get All Passbook Entries
    @GetMapping("/pData")
    public List<Rdpassbooks> rdpass() {
        return prepo.findAll();
    }

    // Save Passbook Entry
    @PostMapping("/psave/{rid}")
    public Rdpassbooks saveUser(@PathVariable("rid") Integer rid,
                                @Valid @RequestBody Rdpassbooks passbook) {

        Rdusers user = rdRepo.findById(rid)
                .orElseThrow(() -> new RuntimeException("RD User Not Found"));

        passbook.setRduser(user);

        return prepo.save(passbook);
    }

    // Update Passbook Entry
    @PutMapping("/pupdate/{pid}/{rid}")
    public Rdpassbooks updatePassbook(@PathVariable Integer pid,
                                      @PathVariable Integer rid,
                                   @Valid   @RequestBody Rdpassbooks passbook) {

        Rdusers user = rdRepo.findById(rid)
                .orElseThrow(() -> new RuntimeException("RD User Not Found"));

        passbook.setPid(pid);
        passbook.setRduser(user);

        return prepo.save(passbook);
    }

    // Delete Passbook Entry
    @DeleteMapping("/pdelete/{pid}")
    public String deletePassbook(@PathVariable Integer pid) {

        prepo.deleteById(pid);

        return "Passbook Deleted Successfully";
    }
    
    @GetMapping("/passbookdetails")
    public List<RdUserPassbookDTO> getPassbookDetails(){

        return service.getPassbookDetails();

    }
    

}