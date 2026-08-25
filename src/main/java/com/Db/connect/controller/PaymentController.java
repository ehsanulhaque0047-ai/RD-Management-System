package com.Db.connect.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.Db.connect.service.PaymentService;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class PaymentController {

    @Autowired
    private PaymentService paymentService;


    // =========================================================
    // CREATE RAZORPAY PAYMENT ORDER
    // =========================================================
    //
    // React calls:
    //
    // POST /payment/create-order/{rid}
    //
    // Example:
    //
    // POST /payment/create-order/15
    //
    // This creates the Razorpay order.
    // It does NOT mark the installment as paid.
    // =========================================================

    @PostMapping("/payment/create-order/{rid}")
    public String createRazorpayOrder(
            @PathVariable("rid") Integer rid) {

        try {

            return paymentService.createRazorpayOrder(rid);

        } catch (Exception e) {

            return "Payment order creation failed: "
                    + e.getMessage();
        }
    }


    // =========================================================
    // VERIFY RAZORPAY PAYMENT
    // =========================================================
    //
    // React calls this AFTER successful Razorpay Checkout.
    //
    // React sends:
    //
    // razorpay_order_id
    // razorpay_payment_id
    // razorpay_signature
    //
    // Backend verifies the signature.
    //
    // ONLY after successful verification:
    //
    // payInstallment(rid)
    //
    // is executed.
    // =========================================================

    @PostMapping("/payment/verify/{rid}")
    public String verifyRazorpayPayment(

            @PathVariable("rid") Integer rid,

            @RequestParam("razorpay_order_id")
            String razorpayOrderId,

            @RequestParam("razorpay_payment_id")
            String razorpayPaymentId,

            @RequestParam("razorpay_signature")
            String razorpaySignature) {

        try {

            return paymentService.verifyRazorpayPayment(
                    rid,
                    razorpayOrderId,
                    razorpayPaymentId,
                    razorpaySignature
            );

        } catch (Exception e) {

            return "Payment verification failed: "
                    + e.getMessage();
        }
    }


    // =========================================================
    // PAY INSTALLMENT
    // =========================================================
    //
    // Existing endpoint.
    //
    // We keep it because your existing project uses it.
    //
    // IMPORTANT:
    // React should NOT call this directly for Razorpay payments.
    // The verification method calls it after successful
    // Razorpay verification.
    // =========================================================

    @PostMapping("/installment/pay/{rid}")
    public String payInstallment(
            @PathVariable("rid") Integer rid) {

        return paymentService.payInstallment(rid);
    }


    // =========================================================
    // EARLY WITHDRAWAL
    // =========================================================

    @PostMapping("/installment/withdraw/{rid}")
    public String withdrawEarly(
            @PathVariable("rid") Integer rid) {

        return paymentService.withdrawEarly(rid);
    }
}