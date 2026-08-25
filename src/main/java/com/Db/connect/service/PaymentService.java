 package com.Db.connect.service;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;

import org.json.JSONObject;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.Db.connect.JPARepository.PrdRepo;
import com.Db.connect.JPARepository.RdRepo;
import com.Db.connect.Rd_user.Rdpassbooks;
import com.Db.connect.Rd_user.Rdusers;

// =========================================
// RAZORPAY IMPORTS
// =========================================

import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.Utils;

import jakarta.transaction.Transactional;


@Service
public class PaymentService {


    // =========================================
    // RD REPOSITORIES
    // =========================================

    @Autowired
    private RdRepo rdRepo;


    @Autowired
    private PrdRepo prdRepo;



    // =========================================
    // RAZORPAY CLIENT
    // =========================================
    //
    // RazorpayClient comes from RazorpayConfig.
    //
    // RazorpayConfig uses:
    //
    // razorpay.key.id
    // razorpay.key.secret
    //
    // from application.properties.
    // =========================================

    private final RazorpayClient razorpayClient;



    // =========================================
    // RAZORPAY SECRET KEY
    // =========================================
    //
    // IMPORTANT:
    //
    // Secret key MUST remain on backend.
    //
    // NEVER put this value inside React.
    // =========================================

    @Value("${razorpay.key.secret}")
    private String razorpayKeySecret;



    // =========================================
    // CONSTRUCTOR
    // =========================================
    //
    // Spring automatically provides the
    // RazorpayClient bean.
    // =========================================

    public PaymentService(
            RazorpayClient razorpayClient) {

        this.razorpayClient = razorpayClient;
    }



    // ============================================================
    // RAZORPAY - CREATE PAYMENT ORDER
    // ============================================================
    //
    // This method ONLY creates an order on Razorpay.
    //
    // It does NOT mark the RD installment as paid.
    //
    // Flow:
    //
    // React
    //    ↓
    // createRazorpayOrder()
    //    ↓
    // Razorpay
    //    ↓
    // order_id
    //    ↓
    // React
    //    ↓
    // Razorpay Checkout
    //
    // ============================================================

    public String createRazorpayOrder(Integer rid)
            throws Exception {


        // =========================================
        // 1. FIND RD ACCOUNT
        // =========================================

        Rdusers user = rdRepo.findById(rid)
                .orElseThrow(() ->
                        new RuntimeException(
                                "RD account not found"
                        )
                );



        // =========================================
        // 2. GET MONTHLY RD INSTALLMENT
        // =========================================

        double rdAmount =
                user.getRdAmount();



        // =========================================
        // 3. CONVERT RUPEES TO PAISE
        // =========================================
        //
        // Razorpay works with paise.
        //
        // Example:
        //
        // ₹3000
        //
        // 3000 × 100
        //
        // = 300000 paise
        // =========================================

        int amountInPaise =
                (int) (rdAmount * 100);



        // =========================================
        // 4. CREATE ORDER REQUEST
        // =========================================

        JSONObject orderRequest =
                new JSONObject();


        orderRequest.put(
                "amount",
                amountInPaise
        );


        orderRequest.put(
                "currency",
                "INR"
        );



        // =========================================
        // 5. CREATE UNIQUE RECEIPT
        // =========================================
        //
        // Example:
        //
        // RD_15_1756123456789
        //
        // This helps us verify that the
        // Razorpay order belongs to RID 15.
        // =========================================

        orderRequest.put(
                "receipt",
                "RD_" + rid + "_"
                        + System.currentTimeMillis()
        );



        // =========================================
        // 6. SEND ORDER TO RAZORPAY
        // =========================================

        Order order =
                razorpayClient.orders.create(
                        orderRequest
                );



        // =========================================
        // 7. RETURN ORDER INFORMATION
        // =========================================
        //
        // Contains:
        //
        // id
        // amount
        // currency
        // receipt
        // status
        // etc.
        // =========================================

        return order.toString();
    }



    // ============================================================
    // RAZORPAY - VERIFY PAYMENT
    // ============================================================
    //
    // This method is called AFTER Razorpay Checkout.
    //
    // React sends:
    //
    // 1. razorpay_order_id
    // 2. razorpay_payment_id
    // 3. razorpay_signature
    //
    // Backend verifies the signature.
    //
    // ONLY after successful verification:
    //
    // payInstallment(rid)
    //
    // is called.
    //
    // ============================================================

    @Transactional
    public String verifyRazorpayPayment(
            Integer rid,
            String razorpayOrderId,
            String razorpayPaymentId,
            String razorpaySignature)
            throws Exception {


        // =========================================
        // 1. FIND RD ACCOUNT
        // =========================================

        Rdusers user = rdRepo.findById(rid)
                .orElseThrow(() ->
                        new RuntimeException(
                                "RD account not found"
                        )
                );



        // =========================================
        // 2. CHECK PAYMENT INFORMATION
        // =========================================

        if (razorpayOrderId == null ||
                razorpayPaymentId == null ||
                razorpaySignature == null) {

            throw new RuntimeException(
                    "Payment information is incomplete."
            );
        }



        // =========================================
        // 3. FETCH ORDER FROM RAZORPAY
        // =========================================
        //
        // We don't blindly trust the frontend.
        //
        // We fetch the order directly from
        // Razorpay.
        // =========================================

        Order order =
                razorpayClient.orders.fetch(
                        razorpayOrderId
                );



        // =========================================
        // 4. VERIFY RECEIPT
        // =========================================
        //
        // When we created the order:
        //
        // RD_15_timestamp
        //
        // So for RID 15:
        //
        // RD_15_
        //
        // must be the beginning of receipt.
        // =========================================

        String receipt =
                order.get("receipt").toString();


        String expectedReceiptPrefix =
                "RD_" + rid + "_";


        if (!receipt.startsWith(
                expectedReceiptPrefix)) {

            throw new RuntimeException(
                    "Razorpay order does not belong to this RD."
            );
        }



        // =========================================
        // 5. VERIFY AMOUNT
        // =========================================
        //
        // Database:
        //
        // ₹3000
        //
        // Razorpay:
        //
        // 300000 paise
        // =========================================

        double rdAmount =
                user.getRdAmount();


        int expectedAmount =
                (int) (rdAmount * 100);


        int razorpayAmount =
                Integer.parseInt(
                        order.get("amount").toString()
                );


        if (razorpayAmount != expectedAmount) {

            throw new RuntimeException(
                    "Payment amount does not match RD installment amount."
            );
        }



        // =========================================
        // 6. VERIFY CURRENCY
        // =========================================

        String currency =
                order.get("currency").toString();


        if (!"INR".equals(currency)) {

            throw new RuntimeException(
                    "Invalid payment currency."
            );
        }



        // =========================================
        // 7. CREATE PAYMENT DATA
        // =========================================
        //
        // These values are returned by
        // Razorpay Checkout.
        // =========================================

        JSONObject paymentData =
                new JSONObject();


        paymentData.put(
                "razorpay_order_id",
                razorpayOrderId
        );


        paymentData.put(
                "razorpay_payment_id",
                razorpayPaymentId
        );


        paymentData.put(
                "razorpay_signature",
                razorpaySignature
        );



        // =========================================
        // 8. VERIFY RAZORPAY SIGNATURE
        // =========================================
        //
        // Razorpay SDK verifies the signature
        // using our SECRET KEY.
        //
        // The secret stays on the backend.
        // =========================================

        boolean verified =
                Utils.verifyPaymentSignature(
                        paymentData,
                        razorpayKeySecret
                );



        // =========================================
        // 9. PAYMENT VERIFICATION FAILED
        // =========================================

        if (!verified) {

            throw new RuntimeException(
                    "Payment verification failed."
            );
        }



        // =========================================
        // 10. PAYMENT VERIFIED
        // =========================================
        //
        // ONLY NOW update the RD passbook.
        // =========================================

        String installmentResult =
                payInstallment(rid);



        // =========================================
        // 11. RETURN SUCCESS
        // =========================================

        return "PAYMENT VERIFIED SUCCESSFULLY. "
                + installmentResult
                + " Razorpay Payment ID = "
                + razorpayPaymentId;
    }



    // =========================================
    // PAY MONTHLY INSTALLMENT
    // =========================================
    //
    // EXISTING RD BUSINESS LOGIC
    //
    // This method should now be called only
    // after successful Razorpay verification.
    // =========================================

    @Transactional
    public String payInstallment(Integer rid) {


        // =========================================
        // 1. FIND RD
        // =========================================

        Rdusers user = rdRepo.findById(rid)
                .orElseThrow(() ->
                        new RuntimeException(
                                "RD account not found"
                        )
                );



        // =========================================
        // 2. GET ALL PASSBOOK RECORDS
        // =========================================

        List<Rdpassbooks> passbooks =
                prdRepo.findByRduser(user);



        // =========================================
        // 3. COUNT INSTALLMENTS
        // =========================================

        int installmentCount =
                passbooks.size();



        // =========================================
        // 4. RD ALREADY COMPLETED?
        // =========================================

        if (installmentCount >= 12) {

            throw new RuntimeException(
                    "RD is already completed."
            );
        }



        // =========================================
        // 5. NEXT INSTALLMENT NUMBER
        // =========================================

        int nextInstallment =
                installmentCount + 1;



        // =========================================
        // 6. PREVENT DUPLICATE PAYMENT
        // =========================================

        boolean alreadyPaidToday =
                passbooks.stream()
                        .anyMatch(p ->
                                LocalDate.now()
                                        .equals(
                                                p.getRddate()
                                        )
                        );


        if (alreadyPaidToday) {

            throw new RuntimeException(
                    "Today's installment has already been paid."
            );
        }



        // =========================================
        // LATE DAY CALCULATION
        // =========================================

        LocalDate dueDate =
                user.getRddate()
                        .plusMonths(
                                nextInstallment - 1
                        );


        LocalDate paymentDate =
                LocalDate.now();


        long daysLate =
                ChronoUnit.DAYS.between(
                        dueDate,
                        paymentDate
                );


        int lateDays =
                (int) Math.max(
                        daysLate,
                        0
                );



        // =========================================
        // FINE
        // =========================================

        double fineAmount =
                lateDays * 10.0;



        // =========================================
        // CREATE PASSBOOK
        // =========================================

        Rdpassbooks passbook =
                new Rdpassbooks();


        passbook.setRduser(user);


        passbook.setRdAmount(
                user.getRdAmount()
        );


        passbook.setRddate(
                paymentDate
        );


        passbook.setLateDay(
                lateDays
        );


        passbook.setFineAmt(
                fineAmount
        );


        // 0 = Active / Not Settled
        // 1 = Settled

        passbook.setFlag(0);


        passbook.setInstallmentNo(
                nextInstallment
        );



        // =========================================
        // SAVE PASSBOOK
        // =========================================

        prdRepo.save(passbook);



        // =========================================
        // CHECK COMPLETION
        // =========================================

        if (nextInstallment == 12) {


            // -----------------------------------------
            // Mark previous records as settled
            // -----------------------------------------

            for (Rdpassbooks p : passbooks) {

                p.setFlag(1);
            }



            // -----------------------------------------
            // Mark current record as settled
            // -----------------------------------------

            passbook.setFlag(1);



            // -----------------------------------------
            // SAVE CHANGES
            // -----------------------------------------

            prdRepo.saveAll(passbooks);

            prdRepo.save(passbook);



            // -----------------------------------------
            // PRINCIPAL
            // -----------------------------------------

            double principal =
                    user.getRdAmount() * 12;



            // -----------------------------------------
            // 15% BONUS
            // -----------------------------------------

            double bonus =
                    principal * 0.15;



            // -----------------------------------------
            // SETTLEMENT AMOUNT
            // -----------------------------------------

            double settlementAmount =
                    principal + bonus;



            return
                    "RD SETTLED SUCCESSFULLY. "
                    + "Principal = ₹"
                    + principal
                    + ", 15% Bonus = ₹"
                    + bonus
                    + ", Settlement Amount = ₹"
                    + settlementAmount;
        }



        // =========================================
        // NORMAL INSTALLMENT SUCCESS
        // =========================================

        return
                "Installment "
                + nextInstallment
                + " paid successfully.";
    }



    // =========================================
    // EARLY WITHDRAWAL
    // =========================================

    @Transactional
    public String withdrawEarly(Integer rid) {


        // =========================================
        // 1. FIND RD
        // =========================================

        Rdusers user = rdRepo.findById(rid)
                .orElseThrow(() ->
                        new RuntimeException(
                                "RD account not found"
                        )
                );



        // =========================================
        // 2. GET INSTALLMENTS
        // =========================================

        List<Rdpassbooks> passbooks =
                prdRepo.findByRduser(user);



        // =========================================
        // 3. COUNT INSTALLMENTS
        // =========================================

        int installmentCount =
                passbooks.size();



        // =========================================
        // 4. CANNOT WITHDRAW AFTER COMPLETION
        // =========================================

        if (installmentCount >= 12) {

            throw new RuntimeException(
                    "RD is already settled. "
                    + "Use settlement instead."
            );
        }



        // =========================================
        // 5. MUST HAVE AT LEAST ONE INSTALLMENT
        // =========================================

        if (installmentCount == 0) {

            throw new RuntimeException(
                    "No installment has been paid."
            );
        }



        // =========================================
        // CALCULATE PRINCIPAL
        // =========================================

        double principalPaid =
                passbooks.stream()
                        .mapToDouble(
                                p -> p.getRdAmount()
                        )
                        .sum();



        // =========================================
        // EARLY WITHDRAWAL = 50%
        // =========================================

        double withdrawalAmount =
                principalPaid * 0.50;



        // =========================================
        // CLOSE RD
        // =========================================

        for (Rdpassbooks p : passbooks) {

            p.setFlag(1);
        }


        prdRepo.saveAll(passbooks);



        // =========================================
        // RETURN RESULT
        // =========================================

        return
                "RD WITHDRAWN SUCCESSFULLY. "
                + "Principal Paid = ₹"
                + principalPaid
                + ", Withdrawal Amount (50%) = ₹"
                + withdrawalAmount;
    }
}