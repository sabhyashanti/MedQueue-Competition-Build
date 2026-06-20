# 🏥 MedQueue: Real-Time Hospital Queue Management System

A full-stack healthcare ecosystem designed to eradicate waiting room chaos. MedQueue intelligently manages Walk-ins and Scheduled Appointments across role-based dashboards, syncing instantly with an automated digital TV signage network to display live queues and estimated wait times.

## 🚀 Live Demo Access
To bypass free-tier cloud hosting SMTP restrictions for this competition, the authentication system is currently in **Demo Mode**. 
* **Live Link:** https://med-queue-competition-build-jcbfcr661-sabhyashantis-projects.vercel.app
* **Demo Email:**(registered staff email)
*     Admin:  mahatmeeyehospital1@gmail.com
*     Receptionist: sabhyashanti7@gmail.com
*     Doctor: gunnu1666@gmail.com
* **Universal Demo OTP:** `123456`

---

## 🖥️ System Modules & Dashboards

The system uses React Protected Routes to ensure that staff members only see the dashboard associated with their specific role. 

### 1. The Receptionist Dashboard (The Intake Hub)
**How it works:** This is the entry point for all patient data. Instead of writing on paper slips, the receptionist manages the flow of the waiting room from a single screen.
* **Rapid Intake:** Receptionists can register a new patient and assign a token in under 10 seconds.
* **Smart Categorization:** The system clearly separates "Walk-ins" (who go straight to the active queue) from "Scheduled Appointments" (who are held in a pending state until they physically arrive).
* **1-Click Pipeline:** A single click moves an arrived patient into the live queue, making them instantly visible to the assigned doctor.

### 2. The Doctor Dashboard (The Control Center)
**How it works:** Doctors have zero administrative overhead. Their dashboard focuses entirely on moving the queue forward.
* **The "Call Next" Engine:** With a single tap, the system automatically archives the patient currently being seen, pulls the next priority patient from the waiting list, and updates the database.
* **Instant TV Trigger:** This "Call Next" action is the catalyst for the entire system; it instantly forces the waiting room TV to update without anyone needing to refresh a screen.

### 3. The Admin Dashboard (Hospital Oversight)
**How it works:** Designed for the Chief Medical Officer or Hospital Admin to monitor the overall health of the hospital's operations.
**Exclusive Staff Management (RBAC):** Strict Role-Based Access Control ensures that *only* the Admin has the security clearance to register new staff members (Doctors, Receptionists) and assign their system roles.
* **System-Wide Analytics:** Views staff activity, patient volume, and system health across all departments.
* **Emergency Override Protocol:** A critical safety feature. With one click, the Admin can halt all standard media on the waiting room TVs and flash a red hospital-wide emergency alert (e.g., "Code Blue", "Fire Evacuation").

### 4. The Digital Signage TV (Patient Waiting Room View)
**How it works:** This is the public-facing URL designed to be cast to a large Smart TV in the waiting area. It entirely replaces the need for receptionists to shout names.
* **Zero-Refresh Live Sync:** Built using asynchronous polling, the React frontend constantly listens for changes. The moment a doctor clicks "Call Next", the TV flashes the new token number instantly.
* **Dynamic Wait Times:** Instead of hardcoded guesses, the system calculates estimated wait times using live data (Current Queue Count × Average Consultation Time), giving patients true visibility into their wait.
* **Department Looping:** Automatically cycles through different departments (Cardiology, General, etc.) so multiple doctors can share a single TV screen.

---

## ✨ Key Technical Features
* **1-Click Patient Processing:** Streamlined UI for rapid queue advancement.
* **Role-Based Security:** Protected React routes ensure secure data access.
* **Passwordless Authentication:** Secure Email OTP login flow (currently bypassed for instant demo access).

## 🛠 Tech Stack
* **Frontend:** React.js, React Router DOM, Custom CSS3
* **Backend:** Node.js, Express.js
* **Database:** PostgreSQL (Hosted on Neon.tech)
* **Authentication:** Nodemailer SMTP 
* **Deployment:** Vercel (Frontend) & Render (Backend)
