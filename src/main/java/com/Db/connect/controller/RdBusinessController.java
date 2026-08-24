 package com.Db.connect.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import com.Db.connect.service.rd.RdBusinessService;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class RdBusinessController {

    @Autowired
    private RdBusinessService rdBusinessService;


    // =========================================
    // CUSTOMER - RD STATUS
    // =========================================

    @GetMapping("/customer/rd-status")
    public String getRdStatus(
            Authentication authentication) {

        // Get username from JWT
        String username =
                authentication.getName();

        // Get customer's RD status
        return rdBusinessService
                .getRdStatus(username);
    }


    // =========================================
    // CUSTOMER - LOAN ELIGIBILITY
    // =========================================

    @GetMapping("/customer/loan-eligibility")
    public String checkLoanEligibility(
            Authentication authentication) {

        // Get username from JWT
        String username =
                authentication.getName();

        // Check logged-in customer's eligibility
        return rdBusinessService
                .getLoanEligibilityMessage(username);
    }


    // =========================================
    // ADMIN - LOAN ELIGIBILITY BY RID
    // =========================================

    @GetMapping("/admin/loan-eligibility/{rid}")
    public String checkLoanEligibilityByRid(
            @PathVariable("rid") Integer rid) {

        // Admin provides customer RID
        // Backend checks that customer's installments
        return rdBusinessService
                .getLoanEligibilityMessageByRid(rid);
    }
}