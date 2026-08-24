 package com.Db.connect.JPARepository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.Db.connect.Dto.RdUserPassbookDTO;
import com.Db.connect.Rd_user.Rdpassbooks;
import com.Db.connect.Rd_user.Rdusers;

public interface PrdRepo
        extends JpaRepository<Rdpassbooks, Integer> {


    // =========================================
    // FIND ALL PASSBOOK RECORDS OF ONE RD USER
    // =========================================

    List<Rdpassbooks> findByRduser(Rdusers rduser);


    // =========================================
    // CUSTOMER
    // GET LOGGED-IN CUSTOMER PASSBOOK
    // =========================================

    @Query("""
        SELECT
            u.rid AS rid,
            u.name AS name,
            u.accno AS accno,

            p.rdAmount AS rdAmount,
            p.rddate AS rddate,
            p.pid AS pid,
            p.installmentNo AS installmentNo,
            p.lateDay AS lateDay,
            p.fineAmt AS fineAmt,
            p.flag AS flag

        FROM Rdpassbooks p

        JOIN p.rduser u

        WHERE u.rid = :rid

        ORDER BY p.installmentNo
        """)
    List<RdUserPassbookDTO> getMyPassbook(
            @Param("rid") Integer rid
    );


    // =========================================
    // ADMIN
    // GET ALL CUSTOMER PASSBOOKS
    // =========================================

    @Query("""
        SELECT
            u.rid AS rid,
            u.name AS name,
            u.accno AS accno,

            p.rdAmount AS rdAmount,
            p.rddate AS rddate,
            p.pid AS pid,
            p.installmentNo AS installmentNo,
            p.lateDay AS lateDay,
            p.fineAmt AS fineAmt,
            p.flag AS flag

        FROM Rdpassbooks p

        JOIN p.rduser u

        ORDER BY u.rid, p.installmentNo
        """)
    List<RdUserPassbookDTO> getPassbookDetails();


    // =========================================
    // ADMIN
    // GET ONE CUSTOMER PASSBOOK BY RID
    // =========================================

    @Query("""
        SELECT
            u.rid AS rid,
            u.name AS name,
            u.accno AS accno,

            p.rdAmount AS rdAmount,
            p.rddate AS rddate,
            p.pid AS pid,
            p.installmentNo AS installmentNo,
            p.lateDay AS lateDay,
            p.fineAmt AS fineAmt,
            p.flag AS flag

        FROM Rdpassbooks p

        JOIN p.rduser u

        WHERE u.rid = :rid

        ORDER BY p.installmentNo
        """)
    List<RdUserPassbookDTO> getCustomerPassbook(
            @Param("rid") Integer rid
    );
}