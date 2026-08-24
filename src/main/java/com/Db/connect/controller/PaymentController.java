package com.Db.connect.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

import com.Db.connect.service.PaymentService;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class PaymentController {

    @Autowired
    private PaymentService paymentService;

    // =========================================
    // PAY INSTALLMENT
    // =========================================

    @PostMapping("/installment/pay/{rid}")
    public String payInstallment(
            @PathVariable Integer rid) {

        return paymentService.payInstallment(rid);
    }


    // =========================================
    // EARLY WITHDRAWAL
    // =========================================

    @PostMapping("/installment/withdraw/{rid}")
    public String withdrawEarly(
            @PathVariable Integer rid) {

        return paymentService.withdrawEarly(rid);
    }
}