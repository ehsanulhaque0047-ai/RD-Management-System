package com.Db.connect.service;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.Db.connect.JPARepository.PrdRepo;
import com.Db.connect.JPARepository.RdRepo;
import com.Db.connect.Rd_user.Rdpassbooks;
import com.Db.connect.Rd_user.Rdusers;

import jakarta.transaction.Transactional;

@Service
public class PaymentService {

    @Autowired
    private RdRepo rdRepo;

    @Autowired
    private PrdRepo prdRepo;


    // =========================================
    // PAY MONTHLY INSTALLMENT
    // =========================================

    @Transactional
    public String payInstallment(Integer rid) {

        // 1. Find RD
        Rdusers user = rdRepo.findById(rid)
                .orElseThrow(() ->
                        new RuntimeException("RD account not found"));


        // 2. Get all passbook records
        List<Rdpassbooks> passbooks =
                prdRepo.findByRduser(user);


        // 3. Count installments
        int installmentCount = passbooks.size();


        // 4. RD already completed?
        if (installmentCount >= 12) {
            throw new RuntimeException(
                    "RD is already completed."
            );
        }


        // 5. Next installment number
        int nextInstallment = installmentCount + 1;


        // 6. Prevent duplicate payment
        boolean alreadyPaidToday = passbooks.stream()
                .anyMatch(p ->
                        LocalDate.now().equals(p.getRddate())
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
                user.getRddate().plusMonths(nextInstallment - 1);

        LocalDate paymentDate =
                LocalDate.now();

        long daysLate =
                ChronoUnit.DAYS.between(dueDate, paymentDate);

        int lateDays = (int) Math.max(daysLate, 0);


        // =========================================
        // FINE
        // =========================================

        double fineAmount = lateDays * 10.0;


        // =========================================
        // CREATE PASSBOOK
        // =========================================

        Rdpassbooks passbook = new Rdpassbooks();

        passbook.setRduser(user);

        passbook.setRdAmount(
                user.getRdAmount()
        );

        passbook.setRddate(paymentDate);

        passbook.setLateDay(lateDays);

        passbook.setFineAmt(fineAmount);

        // 0 = not settled
        passbook.setFlag(0);

        passbook.setInstallmentNo(
                nextInstallment
        );


        prdRepo.save(passbook);


        // =========================================
        // CHECK COMPLETION
        // =========================================

        if (nextInstallment == 12) {

            // Mark all passbook records as settled
            for (Rdpassbooks p : passbooks) {
                p.setFlag(1);
            }

            passbook.setFlag(1);

            prdRepo.saveAll(passbooks);
            prdRepo.save(passbook);


            double principal =
                    user.getRdAmount() * 12;

            double bonus =
                    principal * 0.15;

            double settlementAmount =
                    principal + bonus;


            return "RD SETTLED SUCCESSFULLY. "
                    + "Principal = ₹" + principal
                    + ", 15% Bonus = ₹" + bonus
                    + ", Settlement Amount = ₹"
                    + settlementAmount;
        }


        return "Installment "
                + nextInstallment
                + " paid successfully.";
    }


    // =========================================
    // EARLY WITHDRAWAL
    // =========================================

    @Transactional
    public String withdrawEarly(Integer rid) {

        // 1. Find RD
        Rdusers user = rdRepo.findById(rid)
                .orElseThrow(() ->
                        new RuntimeException("RD account not found"));


        // 2. Get installments
        List<Rdpassbooks> passbooks =
                prdRepo.findByRduser(user);


        // 3. Count installments
        int installmentCount =
                passbooks.size();


        // 4. Cannot withdraw after completion
        if (installmentCount >= 12) {
            throw new RuntimeException(
                    "RD is already settled. Use settlement instead."
            );
        }


        // 5. Must have at least one installment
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


        return "RD WITHDRAWN SUCCESSFULLY. "
                + "Principal Paid = ₹"
                + principalPaid
                + ", Withdrawal Amount (50%) = ₹"
                + withdrawalAmount;
    }
}