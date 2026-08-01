package com.Db.connect.JPARepository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.Db.connect.Dto.RdUserPassbookDTO;
import com.Db.connect.Rd_user.Rdpassbooks;

public interface PrdRepo extends JpaRepository<Rdpassbooks, Integer>{
	@Query("""
		    SELECT
		        u.name AS name,
		        u.accno AS accno,
		        p.rdAmount AS rdAmount,
		        p.rddate AS rddate
		    FROM Rdpassbooks p
		    JOIN p.rduser u
		""")
		List<RdUserPassbookDTO> getPassbookDetails();

}
