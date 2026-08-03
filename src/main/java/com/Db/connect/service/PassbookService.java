 package com.Db.connect.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.Db.connect.Dto.RdUserPassbookDTO;
import com.Db.connect.JPARepository.PrdRepo;
import com.Db.connect.Rd_user.Rdpassbooks;
import com.Db.connect.Rd_user.Rdusers;

@Service
public class PassbookService {

    @Autowired
    private PrdRepo prdRepo;

    // =========================================
    // Create first installment during registration
    // =========================================
    public void createFirstInstallment(Rdusers user) {

        Rdpassbooks passbook = new Rdpassbooks();

        passbook.setRduser(user);
        passbook.setRdAmount(user.getRdAmount());
        passbook.setRddate(LocalDate.now());
        passbook.setLateDay(0);
        passbook.setFineAmt(0.0);
        passbook.setFlag(0);
        passbook.setInstallmentNo(1);

        prdRepo.save(passbook);
    }

    // =========================================
    // ADMIN - View all passbooks
    // =========================================
    public List<Rdpassbooks> getAllPassbooks() {
        return prdRepo.findAll();
    }

    // =========================================
    // ADMIN - View one customer's passbook
    // =========================================
    public List<RdUserPassbookDTO> getCustomerPassbook(Integer rid) {

        // We'll create the repository query next
        return null;
    }

}