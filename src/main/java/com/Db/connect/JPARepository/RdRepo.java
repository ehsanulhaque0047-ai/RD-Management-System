package com.Db.connect.JPARepository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.Db.connect.Dto.RdUserPassbookDTO;
import com.Db.connect.Rd_user.Rdusers;

public interface RdRepo extends JpaRepository<Rdusers, Integer> {
@Query("select r from Rdusers r")
List<Rdusers> getAllUsers();//this is JPQL for custom and complex queries



}
