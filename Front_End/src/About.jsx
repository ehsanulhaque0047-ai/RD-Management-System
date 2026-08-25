import "./about.css";

export default function About() {
  return (
    <div className="resume-container">
      {/* ================= HEADER ================= */}

      <header className="resume-header">
        <h1>Ehsanul Haque</h1>
        <h2>Java Full Stack Developer</h2>

        <div className="contact-info">
          <span>📍 Bangalore, India</span>

          <span>
            📞 <a href="tel:+917975521302">7975521302</a>
          </span>

          <span>
            <a href="mailto:ehsanulhaque0047@gmail.com">
              ehsanulhaque0047@gmail.com
            </a>
          </span>

          <span>
            🔗{" "}
            <a
              href="https://github.com/ehsanulhaque0047-ai"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </span>
        </div>
      </header>

      {/* ================= PROFESSIONAL SUMMARY ================= */}

      <section>
        <h3>PROFESSIONAL SUMMARY</h3>

        <p>
          Java Full Stack Developer with hands-on experience in building web
          applications using Java, Spring Boot, Spring Security, JWT, PostgreSQL
          and React. Experienced in developing REST APIs, authentication and
          authorization, database integration and responsive frontend
          applications. Familiar with Docker, AWS cloud services, basic
          application deployment and Git/GitHub for application development
          workflows.
        </p>
      </section>

      {/* ================= TECHNICAL SKILLS ================= */}

      <section>
        <h3>TECHNICAL SKILLS</h3>

        <div className="skills-grid">
          {/* Languages */}
          <div>
            <strong>Languages:</strong>
            Java, SQL, JavaScript
          </div>

          {/* Backend */}
          <div>
            <strong>Backend:</strong>
            Spring Boot, Spring MVC, Spring Security, REST API, JWT
          </div>

          {/* Frontend */}
          <div>
            <strong>Frontend:</strong>
            React.js, JavaScript, HTML, CSS
          </div>

          {/* Database */}
          <div>
            <strong>Database:</strong>
            PostgreSQL, JPA, Hibernate, pgAdmin
          </div>

          {/* Docker */}
          <div>
            <strong>Docker:</strong>
            Images, Containers, Dockerfile, Build & Run, Port Mapping, Networks,
            Volumes, Docker Compose
          </div>

          {/* AWS */}
          <div>
            <strong>AWS:</strong>
            IAM, EC2, AMI, Instance Types, Key Pairs, Security Groups, VPC, S3,
            RDS, EBS, Elastic IP, CloudWatch, ECR, ECS
          </div>

          {/* Cloud & Deployment */}
          <div>
            <strong>Cloud & Deployment:</strong>
            AWS Cloud Fundamentals, EC2 Deployment, Server Configuration,
            Security Groups, Application Deployment Basics
          </div>

          {/* Git */}
          <div>
            <strong>Git & GitHub:</strong>
            Repository, Branches, Commit, Push, Pull, Merge, Remote Repository,
            GitHub Repository Management
          </div>

          {/* Payment */}
          <div>
            <strong>Payment:</strong>
            Razorpay API, Payment Gateway Integration, Demo Payment Flow
          </div>

          {/* Tools */}
          <div>
            <strong>Tools:</strong>
            Gradle, Postman, Git Bash, VS Code, IntelliJ IDEA
          </div>
        </div>
      </section>

      {/* ================= PROJECTS ================= */}

      <section>
        <h3>PROJECTS</h3>

        <div className="project">
          <h4>RD Management System</h4>

          <p>
            <strong>Technologies:</strong> Java, Spring Boot, Spring Security,
            JWT, PostgreSQL, JPA, Hibernate, React, Docker, Git & GitHub,
            Razorpay API
          </p>

          <ul>
            <li>
              Developed a full-stack Recurring Deposit Management System for
              managing customers, RD accounts and monthly installments.
            </li>

            <li>
              Implemented JWT-based authentication with USER and ADMIN
              role-based authorization.
            </li>

            <li>
              Developed REST APIs for customer management, passbook,
              installments and loan eligibility.
            </li>

            <li>
              Integrated Spring Boot backend with PostgreSQL using Spring Data
              JPA and Hibernate.
            </li>

            <li>
              Built React frontend with protected routes and separate customer
              and admin dashboards.
            </li>

            <li>
              Implemented installment tracking, late payment fine calculation
              and loan eligibility business logic.
            </li>

            <li>
              Containerized the Spring Boot application using Docker and Docker
              Compose for the development environment.
            </li>

            <li>
              Used Git and GitHub for source code management, version control
              and remote repository management.
            </li>
          </ul>
        </div>
      </section>

      {/* ================= PAYMENT INTEGRATION ================= */}

      <section>
        <h3>PAYMENT INTEGRATION</h3>

        <div className="project">
          <h4>Razorpay API – Demo Payment Integration</h4>

          <p>
            Implemented a demo payment integration using the
            <strong> Razorpay API</strong> in the RD Management System.
          </p>

          <ul>
            <li>
              Integrated the Razorpay payment gateway with the Spring Boot
              backend.
            </li>

            <li>Connected the React frontend with the backend payment API.</li>

            <li>Implemented the payment flow for RD installment payments.</li>

            <li>
              Used Razorpay APIs to create and process demo payment orders.
            </li>

            <li>
              Tested the payment flow between the React frontend, Spring Boot
              backend and Razorpay API.
            </li>
          </ul>
        </div>
      </section>

      {/* ================= EXPERIENCE ================= */}

      <section>
        <h3>EXPERIENCE</h3>

        <div className="experience">
          <h4>Java Full Stack Developer Intern</h4>

          <p>
            <strong>6 Months Internship</strong>
          </p>

          <ul>
            <li>Worked with Java and Spring Boot to develop REST APIs.</li>

            <li>
              Worked with PostgreSQL and JPA/Hibernate for database integration.
            </li>

            <li>Developed frontend features using React.js.</li>

            <li>
              Implemented authentication and authorization using Spring Security
              and JWT.
            </li>

            <li>
              Used Git and GitHub for source code management and version
              control.
            </li>
          </ul>
        </div>
      </section>

      {/* ================= EDUCATION ================= */}

      <section>
        <h3>EDUCATION</h3>

        <div className="education">
          <h4>Diploma in Electronics & Communication Engineering</h4>

          <p>Acharya Polytechnic | 2019 – 2022</p>

          <p>Secondary School Education – K.S.E.E.B Bangalore</p>
        </div>
      </section>
    </div>
  );
}
