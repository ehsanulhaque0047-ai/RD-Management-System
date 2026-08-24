package com.Db.connect.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.Db.connect.Dto.RdUserPassbookDTO;
import com.Db.connect.JPARepository.PrdRepo;
import com.Db.connect.Rd_user.Rdpassbooks;
import com.Db.connect.Rd_user.Rdusers;
import com.Db.connect.authuser.entity.AppUser;
import com.Db.connect.authuser.repository.AppUserRepository;

@Service
public class PassbookService {

    @Autowired
    private PrdRepo prdRepo;

    @Autowired
    private AppUserRepository appUserRepository;


    // =========================================
    // CREATE FIRST INSTALLMENT DURING REGISTRATION
    // =========================================

    public void createFirstInstallment(Rdusers user) {

        Rdpassbooks passbook = new Rdpassbooks();

        passbook.setRduser(user);

        passbook.setRdAmount(
                user.getRdAmount()
        );

        passbook.setRddate(
                LocalDate.now()
        );

        passbook.setLateDay(0);

        passbook.setFineAmt(0.0);

        passbook.setFlag(0);

        passbook.setInstallmentNo(1);

        prdRepo.save(passbook);
    }


    // =========================================
    // ADMIN - VIEW ALL PASSBOOKS
    // =========================================

    public List<RdUserPassbookDTO> getAllPassbooks() {

        return prdRepo.getPassbookDetails();
    }


    // =========================================
    // GET LOGGED-IN CUSTOMER RD USER
    // =========================================

    public Rdusers getMyRdUser(String username) {

        AppUser appUser =
                appUserRepository
                    .findByUsername(username)
                    .orElseThrow(() ->
                        new RuntimeException(
                            "User not found"
                        )
                    );

        return appUser.getRdUser();
    }


    // =========================================
    // GET LOGGED-IN CUSTOMER RID
    // =========================================

    public Integer getMyRid(String username) {

        Rdusers rdUser =
                getMyRdUser(username);

        return rdUser.getRid();
    }


    // =========================================
    // CUSTOMER - GET MY PASSBOOK
    // =========================================

    public List<RdUserPassbookDTO> getMyPassbook(
            String username) {

        Integer rid =
                getMyRid(username);

        return prdRepo.getMyPassbook(rid);
    }


    // =========================================
    // CUSTOMER - PAY INSTALLMENT
    // =========================================

    public String payInstallment(
            String username) {

        // Get customer's RD account
        Rdusers user =
                getMyRdUser(username);

        // Get existing passbook records
        List<Rdpassbooks> records =
                prdRepo.findByRduser(user);


        // Get today's date
        LocalDate today =
                LocalDate.now();


        // =========================================
        // CHECK DUPLICATE MONTHLY PAYMENT
        // =========================================

        boolean alreadyPaidThisMonth =
                records.stream()
                    .anyMatch(record ->
                        record.getRddate() != null
                        &&
                        record.getRddate()
                            .getMonth()
                            ==
                            today.getMonth()
                        &&
                        record.getRddate()
                            .getYear()
                            ==
                            today.getYear()
                    );


        if (alreadyPaidThisMonth) {

            return
                "This month's installment has already been paid.";
        }


        // =========================================
        // CALCULATE NEXT INSTALLMENT
        // =========================================

        int installmentCount =
                records.size();

        int nextInstallmentNo =
                installmentCount + 1;


        // =========================================
        // CHECK RD COMPLETION
        // =========================================

        if (nextInstallmentNo > 12) {

            return
                "RD is already completed. No more installments are allowed.";
        }


        // =========================================
        // CREATE NEW PASSBOOK RECORD
        // =========================================

        Rdpassbooks passbook =
                new Rdpassbooks();


        passbook.setRduser(user);

        passbook.setRdAmount(
                user.getRdAmount()
        );

        passbook.setRddate(
                LocalDate.now()
        );

        passbook.setLateDay(0);

        passbook.setFineAmt(0.0);

        passbook.setFlag(0);

        passbook.setInstallmentNo(
                nextInstallmentNo
        );


        // Save payment
        prdRepo.save(passbook);


        return
            "Installment "
            + nextInstallmentNo
            + " paid successfully.";
    }


    // =========================================
    // GET CUSTOMER PASSBOOK RECORDS
    // =========================================

    public List<Rdpassbooks> getMyPassbookRecords(
            String username) {

        Rdusers user =
                getMyRdUser(username);

        return prdRepo.findByRduser(user);
    }


    // =========================================
    // ADMIN
    // VIEW ONE CUSTOMER PASSBOOK BY RID
    // =========================================

    public List<RdUserPassbookDTO> getCustomerPassbook(
            Integer rid) {

        return prdRepo.getCustomerPassbook(rid);
    }
}