 package com.Db.connect.Dto;

import java.time.LocalDate;

public interface RdUserPassbookDTO {

    // =========================================
    // CUSTOMER DETAILS
    // =========================================

    // Customer RID
    Integer getRid();

    // Customer name
    String getName();

    // Customer account number
    String getAccno();


    // =========================================
    // PASSBOOK DETAILS
    // =========================================

    // RD monthly amount
    Double getRdAmount();

    // Payment date
    LocalDate getRddate();

    // Passbook ID
    Integer getPid();

    // Installment number
    Integer getInstallmentNo();

    // Number of late days
    Integer getLateDay();

    // Fine amount
    Double getFineAmt();

    // 0 = Active
    // 1 = Settled
    Integer getFlag();
}