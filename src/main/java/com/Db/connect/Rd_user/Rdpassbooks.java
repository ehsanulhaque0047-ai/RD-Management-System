package com.Db.connect.Rd_user;

import java.time.LocalDate;
import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
@Entity
@Table(name = "rdPassbooks")
public class Rdpassbooks {
	 



	 

	    @Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
	    @Column(name = "pid")
	    private Integer pid;

	    
	   

	    @JsonBackReference
	    @ManyToOne
	    @JoinColumn(name = "rid")
	    private Rdusers rduser;

	    @NotNull(message = "RD Amount is required")
	    @DecimalMin(value = "100.0",
	    message = "Amount should be greater than 100")
	    @Column(name = "rd_amount")
	    private Double rdAmount;
	    
	    @NotNull(message = "RD Date is required")
	    @Column(name = "rddate")
	    private LocalDate rddate;
	    
	    @NotNull(message = "Late day is required")
	    @Min(value = 0,
	    message = "Late day cannot be negative")
	    @Column(name = "late_day")
	    private Integer lateDay;
	    
	    @Column(name = "installment_no")
	    private Integer installmentNo;
	    
	   
	    public Integer getInstallmentNo() {
			return installmentNo;
		}

		public void setInstallmentNo(Integer installmentNo) {
			this.installmentNo = installmentNo;
		}

		public Integer getPid() {
			return pid;
		}

		public void setPid(Integer pid) {
			this.pid = pid;
		}

		public Rdusers getRduser() {
		    return rduser;
		}

		public void setRduser(Rdusers rduser) {
		    this.rduser = rduser;
		}

		public Double getRdAmount() {
			return rdAmount;
		}

		public void setRdAmount(Double rdAmount) {
			this.rdAmount = rdAmount;
		}

		public LocalDate getRddate() {
			return rddate;
		}

		public void setRddate(LocalDate rddate) {
			this.rddate = rddate;
		}

		public Integer getLateDay() {
			return lateDay;
		}

		public void setLateDay(Integer lateDay) {
			this.lateDay = lateDay;
		}

		public Double getFineAmt() {
			return fineAmt;
		}

		public void setFineAmt(Double fineAmt) {
			this.fineAmt = fineAmt;
		}

		public Integer getFlag() {
			return flag;
		}

		public void setFlag(Integer flag) {
			this.flag = flag;
		}

		@Column(name = "fine_amt")
	    private Double fineAmt;

		@Column(name = "flag", nullable = false)
		private Integer flag = 0;

	}

