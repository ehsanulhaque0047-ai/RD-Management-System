 package com.Db.connect.service.rd;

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
public class RdBusinessService {

    @Autowired
    private PrdRepo prdRepo;

    @Autowired
    private AppUserRepository appUserRepository;


    // =========================================
    // CUSTOMER
    // GET LOGGED-IN CUSTOMER RD
    // =========================================

    public Rdusers getMyRdUser(String username) {

        AppUser appUser =
                appUserRepository
                    .findByUsername(username)
                    .orElseThrow(() ->
                        new RuntimeException("User not found"));

        return appUser.getRdUser();
    }


    // =========================================
    // CUSTOMER
    // GET MY PASSBOOK RECORDS
    // =========================================

    public List<Rdpassbooks> getMyPassbookRecords(
            String username) {

        Rdusers user =
                getMyRdUser(username);

        return prdRepo.findByRduser(user);
    }


    // =========================================
    // CUSTOMER
    // GET INSTALLMENTS PAID
    // =========================================

    public int getInstallmentsPaid(
            String username) {

        List<Rdpassbooks> records =
                getMyPassbookRecords(username);

        return records.size();
    }


    // =========================================
    // CUSTOMER
    // GET INSTALLMENTS REMAINING
    // =========================================

    public int getInstallmentsRemaining(
            String username) {

        int paid =
                getInstallmentsPaid(username);

        return Math.max(0, 12 - paid);
    }


    // =========================================
    // CUSTOMER
    // GET RD STATUS
    // =========================================

    public String getRdStatus(
            String username) {

        int paid =
                getInstallmentsPaid(username);

        if (paid >= 12) {
            return "COMPLETED";
        }

        return "ACTIVE";
    }


    // =========================================
    // CUSTOMER
    // GET TOTAL AMOUNT PAID
    // =========================================

    public double getTotalAmountPaid(
            String username) {

        List<Rdpassbooks> records =
                getMyPassbookRecords(username);

        return records.stream()
                .mapToDouble(
                    record -> record.getRdAmount()
                )
                .sum();
    }


    // =========================================
    // CUSTOMER
    // GET TOTAL FINE
    // =========================================

    public double getTotalFine(
            String username) {

        List<Rdpassbooks> records =
                getMyPassbookRecords(username);

        return records.stream()
                .mapToDouble(
                    record -> record.getFineAmt()
                )
                .sum();
    }


    // =========================================
    // CUSTOMER
    // LOAN ELIGIBILITY
    // =========================================

    public boolean isLoanEligible(
            String username) {

        int paid =
                getInstallmentsPaid(username);

        return paid >= 6;
    }


    // =========================================
    // CUSTOMER
    // LOAN ELIGIBILITY MESSAGE
    // =========================================

    public String getLoanEligibilityMessage(
            String username) {

        int paid =
                getInstallmentsPaid(username);

        if (paid >= 6) {

            return "You are eligible for a loan.";
        }

        int remaining =
                6 - paid;

        return "You are not eligible yet. "
                + remaining
                + " more installment(s) required.";
    }


    // =====================================================
    // ADMIN
    // GET CUSTOMER PASSBOOK BY RID
    // =====================================================

    public List<RdUserPassbookDTO> getCustomerPassbookByRid(
            Integer rid) {

        return prdRepo.getCustomerPassbook(rid);
    }


    // =====================================================
    // ADMIN
    // GET INSTALLMENTS PAID BY RID
    // =====================================================

    public int getInstallmentsPaidByRid(
            Integer rid) {

        List<RdUserPassbookDTO> records =
                getCustomerPassbookByRid(rid);

        return records.size();
    }


    // =====================================================
    // ADMIN
    // CHECK LOAN ELIGIBILITY BY RID
    // =====================================================

    public boolean isLoanEligibleByRid(
            Integer rid) {

        int paid =
                getInstallmentsPaidByRid(rid);

        return paid >= 6;
    }


    // =====================================================
    // ADMIN
    // LOAN ELIGIBILITY MESSAGE BY RID
    // =====================================================

    public String getLoanEligibilityMessageByRid(
            Integer rid) {

        List<RdUserPassbookDTO> records =
                getCustomerPassbookByRid(rid);

        // Customer does not exist / no passbook
        if (records.isEmpty()) {

            return "No customer found for RID "
                    + rid
                    + ".";
        }


        int paid =
                records.size();


        // Customer is eligible after 6 installments
        if (paid >= 6) {

            return "Customer with RID "
                    + rid
                    + " is eligible for a loan.";
        }


        int remaining =
                6 - paid;

        return "Customer with RID "
                + rid
                + " is not eligible yet. "
                + remaining
                + " more installment(s) required.";
    }
}