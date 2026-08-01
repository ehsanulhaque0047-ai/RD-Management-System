package com.Db.connect.Rd_user;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Pattern;
 
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
 
 

 

 
@Entity
@Table(name = "Rd_users")
public class Rdusers {








    // Primary Key
 
	@Id
	@GeneratedValue (strategy = GenerationType.IDENTITY)
    @Column(name = "rid")
    private Integer rid;

    // Customer Details
	@NotBlank(message = "Name is required")
	@Column(name = "name")
	private String name;
	
	@NotBlank(message = "Address is required")
	@Column(name = "addr")
	private String addr;

	@NotBlank(message = "Mobile number is required")
	@Pattern(regexp = "^[6-9]\\d{9}$",
	         message = "Mobile number must be 10 digits")
	@Column(name = "mob")
	private String mob;
	
	@NotNull(message = "Date of Birth is required")
	@Column(name = "dob")
	private LocalDate dob;

	@NotBlank(message = "Gender is required")
	@Column(name = "gender")
	private String gender;
	
     
    @Column(name = "rddate")
    private LocalDate rddate;

    @NotNull(message = "RD Amount is required")
    @DecimalMin(value = "100.0",
    message = "Minimum RD amount is 100")
    @Column(name = "rd_amount")
    private Double rdAmount;

    @NotBlank(message = "Occupation is required")
    @Column(name = "occupation")
    private String occupation;

    // Account Details
    @NotBlank(message = "Account Number is required")
    @Column(name = "accno")
    private String accno;

    @NotBlank(message = "Aadhaar Number is required")
    @Pattern(regexp = "^\\d{12}$",
    message = "Aadhaar must contain 12 digits")
    @Column(name = "adharno")
    private String adharno;

    @NotBlank(message = "PAN Number is required")
    @Column(name = "panno")
    private String panno;

    // Nominee Details
    @NotBlank(message = "nominee Name is required")
    @Column(name = "nominee_name")
    private String nomineeName;

    @NotBlank(message = "nominee Name is required")
    @Column(name = "nomineeadharno")
    private String nomineeAdharno;

    public Integer getRid() {
		return rid;
	}

	public void setRid(Integer rid) {
		this.rid = rid;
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

	@Column(name = "npanno")
    private String npanno;

    @Column(name = "naddr")
    private String naddr;

    @Column(name = "agree")
    private Boolean agree;

    // Paste here ↓↓↓

    

    @JsonManagedReference
    @OneToMany(mappedBy = "rduser",
            cascade = CascadeType.ALL,
            orphanRemoval = true)
    private List<Rdpassbooks> passbooks = new ArrayList<>();// List of all p entries for this RD user (initialized to avoid NullPointerException)

	public List<Rdpassbooks> getPassbooks() {
		return passbooks;
	}

	public void setPassbooks(List<Rdpassbooks> passbooks) {
		this.passbooks = passbooks;
	}

 }
    


