package com.Db.connect.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.Db.connect.Dto.RegisterCustomerRequest;
import com.Db.connect.JPARepository.RdRepo;
import com.Db.connect.Rd_user.Rdusers;
import com.Db.connect.service.RdService;

import jakarta.validation.Valid;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class RdControllers {
	private static final String RID2 = "rid";// Constant for the PathVariable name to avoid repeating the string "rid"
	@Autowired
	private RdService service;
	@GetMapping("/customer/rd")
	public Rdusers getMyRdDetails(Authentication authentication) {

	    String username = authentication.getName();

	    return service.getMyRdDetails(username);
	}
@PostMapping("/save")
public Rdusers saveUser(
        @Valid @RequestBody RegisterCustomerRequest request) {

    return service.saveUser(request);
}

@PutMapping("/update/{rid}")
public Rdusers updateUser(@PathVariable(RID2) Integer rid,
                          @Valid @RequestBody Rdusers user) {

    return service.updateUser(rid, user);
}
@DeleteMapping("/delete/{rid}")
public String deleteUser(@PathVariable(RID2) Integer rid) {

    service.deleteById(rid);
    return "Record Deleted Successfully";
}
@GetMapping("/all")
public List<Rdusers> allUsers() {
    return service.getAllUsers();
}

}

 