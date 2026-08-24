package com.Db.connect.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.Db.connect.Dto.RdUserPassbookDTO;
import com.Db.connect.service.PassbookService;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class PassbookController {

    @Autowired
    private PassbookService passbookService;


    // =========================================
    // ADMIN
    // VIEW ALL PASSBOOKS
    // =========================================

    @GetMapping("/admin/passbooks")
    public List<RdUserPassbookDTO> getAllPassbooks() {

        return passbookService.getAllPassbooks();
    }


    // =========================================
    // CUSTOMER
    // PAY MONTHLY RD INSTALLMENT
    // =========================================

    @PostMapping("/customer/pay-installment")
    public String payInstallment(
            Authentication authentication) {

        // Get username from JWT
        String username =
                authentication.getName();

        // Process installment payment
        return passbookService
                .payInstallment(username);
    }


    // =========================================
    // ADMIN
    // VIEW PASSBOOK BY CUSTOMER RID
    // =========================================

    @GetMapping("/admin/passbook/{rid}")
    public List<RdUserPassbookDTO> getCustomerPassbook(
            @PathVariable("rid") Integer rid) {

        return passbookService.getCustomerPassbook(rid);
    }
    // =========================================
    // CUSTOMER
    // VIEW OWN PASSBOOK
    // =========================================

    @GetMapping("/customer/passbook")
    public List<RdUserPassbookDTO> myPassbook(
            Authentication authentication) {

        // Get username from JWT
        String username =
                authentication.getName();

        // Get customer's own passbook
        return passbookService
                .getMyPassbook(username);
    }
}