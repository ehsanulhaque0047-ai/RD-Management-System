 package com.Db.connect.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.Db.connect.Dto.RdUserPassbookDTO;
import com.Db.connect.Rd_user.Rdpassbooks;
import com.Db.connect.service.PassbookService;
import com.Db.connect.service.RdService;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class PassbookController {

    @Autowired
    private PassbookService passbookService;

    @Autowired
    private RdService rdService;

    // ==========================
    // ADMIN
    // View All Passbooks
    // ==========================
    @GetMapping("/admin/passbooks")
    public List<Rdpassbooks> getAllPassbooks() {
        return passbookService.getAllPassbooks();
    }

    // ==========================
    // ADMIN
    // View Passbook By Customer
    // ==========================
    @GetMapping("/admin/passbook/{rid}")
    public List<RdUserPassbookDTO> getCustomerPassbook(
            @PathVariable Integer rid) {

        return passbookService.getCustomerPassbook(rid);
    }

    // ==========================
    // CUSTOMER
    // (We'll implement after login)
    // ==========================
    @GetMapping("/customer/passbook")
    public List<RdUserPassbookDTO> myPassbook() {

        // After authentication we won't take RID from URL.
        // We'll get the logged-in user automatically.
        return null;
    }
}