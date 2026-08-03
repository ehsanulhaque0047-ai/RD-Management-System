package com.Db.connect.Dto;

import java.time.LocalDate;

public class RegisterCustomerRequest {
	private String username;

	private String password;

	private String confirmPassword;
	
	private String name;

	private String addr;

	public String getUsername() {
		return username;
	}

	public void setUsername(String username) {
		this.username = username;
	}

	public String getPassword() {
		return password;
	}

	public void setPassword(String password) {
		this.password = password;
	}

	public String getConfirmPassword() {
		return confirmPassword;
	}

	public void setConfirmPassword(String confirmPassword) {
		this.confirmPassword = confirmPassword;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getAddr() {
		return addr;
	}

	public void setAddr(String addr) {
		this.addr = addr;
	}

	public String getMob() {
		return mob;
	}

	public void setMob(String mob) {
		this.mob = mob;
	}

	public LocalDate getDob() {
		return dob;
	}

	public void setDob(LocalDate dob) {
		this.dob = dob;
	}

	public String getGender() {
		return gender;
	}

	public void setGender(String gender) {
		this.gender = gender;
	}

	public LocalDate getRddate() {
		return rddate;
	}

	public void setRddate(LocalDate rddate) {
		this.rddate = rddate;
	}

	public Double getRdAmount() {
		return rdAmount;
	}

	public void setRdAmount(Double rdAmount) {
		this.rdAmount = rdAmount;
	}

	public String getOccupation() {
		return occupation;
	}

	public void setOccupation(String occupation) {
		this.occupation = occupation;
	}

	public String getAccno() {
		return accno;
	}

	public void setAccno(String accno) {
		this.accno = accno;
	}

	public String getAdharno() {
		return adharno;
	}

	public void setAdharno(String adharno) {
		this.adharno = adharno;
	}

	public String getPanno() {
		return panno;
	}

	public void setPanno(String panno) {
		this.panno = panno;
	}

	public String getNomineeName() {
		return nomineeName;
	}

	public void setNomineeName(String nomineeName) {
		this.nomineeName = nomineeName;
	}

	public String getNomineeAdharno() {
		return nomineeAdharno;
	}

	public void setNomineeAdharno(String nomineeAdharno) {
		this.nomineeAdharno = nomineeAdharno;
	}

	public String getNpanno() {
		return npanno;
	}

	public void setNpanno(String npanno) {
		this.npanno = npanno;
	}

	public String getNaddr() {
		return naddr;
	}

	public void setNaddr(String naddr) {
		this.naddr = naddr;
	}

	public Boolean getAgree() {
		return agree;
	}

	public void setAgree(Boolean agree) {
		this.agree = agree;
	}

	private String mob;

	private LocalDate dob;

	private String gender;

	private LocalDate rddate;

	private Double rdAmount;

	private String occupation;

	private String accno;

	private String adharno;

	private String panno;

	private String nomineeName;

	private String nomineeAdharno;

	private String npanno;

	private String naddr;

	private Boolean agree;
}
