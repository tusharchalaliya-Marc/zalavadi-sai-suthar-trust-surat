# Zalavadi Sai Suthar Charitable Trust Surat
## (ઝાલાવાડી સાઈ સુથાર ચેરીટેબલ ટ્રસ્ટ સુરત)

A complete, modern, responsive Community Management Web Portal for **Zalavadi Sai Suthar Charitable Trust Surat**. Built with React.js, Vite, Tailwind CSS, Node.js, Express.js, Firebase Auth, and MongoDB Atlas.

---

## 🌟 Key Highlights & Features

### 1. Cultural Identity & Design
- **Trust Name:** ઝાલાવાડી સાઈ સુથાર ચેરીટેબલ ટ્રસ્ટ સુરત (Zalavadi Sai Suthar Charitable Trust Surat)
- **Color Palette:** Royal Burgundy (`#360C1F`, `#4A152D`) & Warm Sand Beige (`#DDC3A5`, `#FBF9F6`).
- **Typography:** Authentic Gujarati typography loaded via Google Font **Noto Sans Gujarati** with full bilingual support (**ગુજરાતી & English**).
- **Responsive Layout:** 100% mobile, tablet, and desktop responsive with smooth card hover animations, traditional motifs, and accessible navigation.

### 2. Complete Bilingual Support (ગુજરાતી / English)
- Global 1-click language switcher in the navbar.
- High-fidelity translations across navigation, buttons, forms, status badges, and slogans.

### 3. Unified Global Search System
- Press `Ctrl + K` or click the search bar from anywhere to search in real time across:
  - **Members** (સભ્યો)
  - **Families** (પરિવારો)
  - **Businesses** (વેપાર અને ઉદ્યોગ)
  - **Events** (કાર્યક્રમો)
  - **News & Besnu** (સમાચાર અને બેસણું)
  - **Achievements** (તેજસ્વી તારલાઓ)

### 4. Community Modules Included
- **Home Page:** Real live statistics directly connected to database (Total Members / કુલ સભ્યો, Total Families / કુલ પરિવારો, Connected Villages, Events, Businesses, Donations), President's message, quick navigation cards, upcoming events preview, latest news, Besnu notices, and photo gallery spotlight.
- **Society Info:** History (૨૦૦૪ થી ૨૦૨૬), mission, vision, constitution & rules, official circulars, and downloadable PDF forms.
- **Committee Directory:** Executive committee, board of trustees, youth wing, women wing, and advisors with designations, native villages, phone, and direct WhatsApp links.
- **Member Directory:** Search by name/village/profession/education/blood group, profile cards, detailed modals, pagination, and privacy protection (masks phone numbers for public guests).
- **Family Directory:** Family ID codes, family heads, native village, member counts, and detailed family tree breakdown (relationships, ages, occupations).
- **Education & Career:** Board toppers (10th/12th), UPSC/GPSC competitive exam rankers, degree gold medalists, Samaj scholarship scheme details, and member achievement submission.
- **Business Directory:** Yellow Pages for community entrepreneurs with category filters, company description, phone, WhatsApp chat, and website links.
- **Events & Programs:** Upcoming and completed events, date/time/venue, and instant online RSVP event pass generation.
- **News & Announcements:** Categories for notices, celebrations, and obituary (બેસણું / સાદડી) notices with condolence phone numbers.
- **Photo Gallery:** Event-wise albums with responsive lightbox viewer (zoom, next, previous).
- **Donations & Transparency:** Campaign progress bars (Samaj Bhavan, Student Aid, Medical Relief, Gau Seva), official bank details, UPI QR code, online donation submission, and verified Donors Honor Roll.
- **Contact Us:** Samaj Bhavan location, working hours, 24x7 helpline, interactive inquiry form, and Google Maps integration.

### 5. Multi-Auth System (Member, Admin & Firebase Google Login)
- **Type 1: Member Login (સભ્ય પ્રવેશ - `/login` or `/member/login`):**
  - Designed for community members.
  - Multi-identifier authentication: members can log in using their **Member Code** (e.g. `SMJ-2026-0001`), **Registered Mobile** (e.g. `9825012345`), or **Email** (`rajesh.patel@gmail.com`).
  - **Firebase Google 1-Click Login:** Direct "Sign in with Google" button with automatic membership profile creation and sync.
  - Seamlessly redirects to the **Member Dashboard** (`/dashboard`) with Digital ID Card, Family details, and profile manager.
- **Type 2: Admin Login (સંચાલક / વહીવટી પ્રવેશ - `/admin/login`):**
  - Dedicated high-security administrative portal styled with security badge, shield styling, and audit warning.
  - Strict Role-Based Access Control (RBAC): restricted exclusively to `super_admin`, `admin`, and `committee` roles.
  - Automatic barrier: any regular registered member attempting to log in here is rejected with a 403 Forbidden security alert (`"આ ખાતા પાસે વહીવટી પ્રવેશ અધિકાર નથી"`).
  - Automatically redirects authenticated officers to the **Admin Dashboard** (`/admin`).
- **Roles:** `super_admin`, `admin`, `committee`, `member`, `visitor`.
- Secure bcrypt password hashing and JWT token verification.
- Admin approval workflow for new member registrations.
- Member privacy settings (control visibility of phone number and address in public directory).

### 6. Admin Dashboard (All 12 Modules with Full CRUD)
1. **Overview & System KPIs** (Live statistics counters and pending approval alerts)
2. **Member Management** (Approve/Reject registrations, delete, search, status filter)
3. **Family Management** (Create, edit, delete, link members)
4. **Event Management** (Create events, view registered attendees count)
5. **News & Notice Management** (Publish news, urgent circulars, and besnu notices)
6. **Gallery Management** (Create albums, add photo URLs, delete)
7. **Business Management** (Review member submissions, approve, delete)
8. **Education Management** (Approve student achievements, add scholarships)
9. **Donation Management** (Verify donations, record receipts, manage campaigns)
10. **User Management** (Role assignment, active/suspended status)
11. **Website Settings** (Site name in Gujarati/English, slogans, bank details, address)
12. **Committee Management** (Manage trustees, designations, contact numbers)

### 7. Member Dashboard
- **Digital Samaj ID Card:** Authentic digital membership card preview with photo, QR code, blood group, member code, registration year, and print option.
- **Personal Profile Editor:** Update education, profession, contact, and address.
- **Privacy Settings:** Choose whether to show or hide phone number and address in directory.
- **Security:** Password change tool.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, Vite, Tailwind CSS, Lucide React Icons, React Router v6 |
| **Backend** | Node.js, Express.js, REST API, Morgan logger, Express Rate Limit |
| **Database** | MongoDB & Mongoose (with built-in Resilient Storage Engine fallback) |
| **Authentication**| JWT (JSON Web Tokens), Bcrypt.js password hashing, RBAC middleware |
| **File Storage** | Multer file upload (Local `/uploads` + Cloudinary architecture) |

---

## 🚀 Quick Start Guide

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or later
- [npm](https://www.npmjs.com/) v9 or later
- (Optional) Local MongoDB or MongoDB Atlas URI (if absent, the application automatically runs using its built-in resilient file storage engine!)

### Step 1: Clone or Navigate to Directory
```bash
cd d:\samaj
```

### Step 2: Install Dependencies
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Step 3: Seed Database with Rich Gujarati Samaj Data
```bash
cd backend
npm run seed
```
This populates the portal with authentic Gujarati members (Surat, Rajkot, Amreli, Ahmedabad, etc.), families, upcoming events, news, business directory listings, achievements, matrimonial profiles, and committee members!

### Step 4: Run Application
Open two terminal windows:

**Terminal 1 (Backend API):**
```bash
cd backend
npm run dev
# Running on http://localhost:5000
```

**Terminal 2 (Frontend App):**
```bash
cd frontend
npm run dev
# Running on http://localhost:5173
```

Open your browser and navigate to:
**http://localhost:5173**

---

## 🔑 Pre-Configured Demo Credentials & Dual Logins

The application features **two distinct login portals**:

### 1. સભ્ય પ્રવેશ (Member Login Portal)
Accessible at: **http://localhost:5173/login** (or `/member/login`)
Members can sign in using **any** of the 3 identifiers:
- **Member Code** (e.g. `SMJ-2026-0001`)
- **Registered Mobile Number** (e.g. `9825012345`)
- **Email Address** (e.g. `rajesh.patel@gmail.com`)

| Member Name | Member Code | Mobile | Email | Password |
|---|---|---|---|---|
| **રાજેશભાઈ પટેલ** | `SMJ-2026-0001` | `9825012345` | `rajesh.patel@gmail.com` | `Member@123` |
| **કેતનભાઈ મહેતા** | `SMJ-2026-0002` | `9825098765` | `ketan.mehta@gmail.com` | `Member@123` |
| **પ્રિયાબેન શાહ** | `SMJ-2026-0003` | `9825123456` | `priya.shah@gmail.com` | `Member@123` |

*Redirects to:* `/dashboard` (Member Dashboard with Digital ID Card, Family View, Profile Settings)

---

### 2. સંચાલક પ્રવેશ (Administrative Login Portal)
Accessible at: **http://localhost:5173/admin/login** (or top navbar **"વહીવટી પોર્ટલ (Admin Portal)"** button)
Protected by strict role checking. If a regular member attempts to log in here, access is denied.

| Role | Officer Name | Email / Username | Password |
|---|---|---|---|
| **Super Admin (મુખ્ય સંચાલક)** | મનસુખભાઈ પટેલ | `admin@samastgujarati.org` | `Admin@123` |
| **Society Admin (મહામંત્રી)** | કિરીટભાઈ દેસાઈ | `secretary@samastgujarati.org` | `Admin@123` |

*Redirects to:* `/admin` (Admin Dashboard with all 12 management modules)

> *Tip: On both login pages, convenient 1-click demo buttons automatically populate the credentials for instant testing!*

---

## 💾 Database Architecture: JSON Files & 1-Click MongoDB Migration

The project uses an intelligent **Dual-Mode Database Architecture**:
1. **Zero-Configuration Out-of-the-Box Mode (JSON Files):**
   - When running on a machine without a local `mongod` service, the backend automatically uses its resilient file store located in `backend/data/*.json`.
   - Every single CRUD operation (create, read, update, delete, search, sort, filter) functions identically to MongoDB without crashing!
2. **Native MongoDB Mode:**
   - Whenever you want to connect to a real MongoDB database (local or MongoDB Atlas in the cloud), simply edit `backend/.env`:
     ```env
     MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/samaj_portal?retryWrites=true&w=majority
     ```
   - Restart the server — it will automatically connect natively via Mongoose!
3. **1-Click Sync from JSON to MongoDB:**
   - To transfer all your JSON data directly into your live MongoDB database:
     ```bash
     cd backend
     npm run sync-to-mongo
     ```
   - The migration utility will connect to your MongoDB, clear/create collections, and migrate all 13 collections cleanly with zero data loss!

---

## 📁 Project Structure

```
d:\samaj/
├── backend/
│   ├── config/
│   │   ├── db.js             # Dual-mode MongoDB connection & resilient fallback
│   │   ├── store.js          # Persistent JSON store adapter matching Mongoose API
│   │   └── upload.js         # Multer configuration for file uploads
│   ├── controllers/         # All 14 REST API controllers
│   ├── middleware/          # auth.js (JWT validation & RBAC authorization)
│   ├── models/              # 13 Mongoose & unified store schemas
│   ├── routes/              # Express API route modules
│   ├── seed/                # seedData.js & seed.js (Authentic Gujarati dataset)
│   ├── uploads/             # Static file storage directory
│   ├── data/                # Persistent file storage store
│   ├── .env                 # Environment variables
│   ├── server.js            # Express application bootstrap
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/      # Navbar, Footer, GlobalSearchModal, ProtectedRoute
│   │   ├── context/         # AuthContext, LanguageContext, NotificationContext
│   │   ├── i18n/            # translations.js (Full Gujarati & English dictionary)
│   │   ├── pages/           # All 18 application pages
│   │   │   ├── Home.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Committee.jsx
│   │   │   ├── Members.jsx
│   │   │   ├── Families.jsx
│   │   │   ├── Education.jsx
│   │   │   ├── Business.jsx
│   │   │   ├── Events.jsx
│   │   │   ├── News.jsx
│   │   │   ├── Gallery.jsx
│   │   │   ├── Donation.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── ForgotPassword.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── MemberDashboard.jsx
│   │   │   └── NotFound.jsx
│   │   ├── services/        # api.js fetch wrapper with token injection
│   │   ├── App.jsx          # Route declarations & layout
│   │   ├── index.css        # Tailwind directives & Gujarati styling
│   │   └── main.jsx
│   ├── index.html           # Google Fonts: Noto Sans Gujarati & Inter
│   ├── vite.config.js       # Vite proxy config (/api -> localhost:5000)
│   ├── tailwind.config.js   # Custom Navy, Gold, and Saffron theme
│   └── package.json
│
├── API_DOCUMENTATION.md     # Complete REST API reference
├── .env.example             # Template for environment variables
├── package.json             # Root workspace scripts
└── README.md                # Project documentation
```

---

## 🔒 Security & Data Privacy

1. **Member Contact Protection:** Phone numbers and residential addresses are masked for public visitors. Only logged-in members whose peers have not opted into privacy masking can view direct contact details.
2. **Financial Confidentiality:** Exact bank transaction references and anonymous donors are kept confidential on public donation screens.
3. **Input Sanitization & Rate Limiting:** All endpoints have rate limiters to prevent brute force and abuse.

---

## 🌐 Production Deployment

### Frontend (e.g. Vercel, Netlify, or Static Web Server)
```bash
cd frontend
npm run build
# The dist/ directory contains production assets ready for deployment
```

### Backend (e.g. Railway, Render, DigitalOcean, or Ubuntu VPS)
```bash
cd backend
# Set environment variables in your cloud provider:
# MONGODB_URI=mongodb+srv://...
# JWT_SECRET=your_production_secret
# PORT=5000
npm start
```

---

## 📜 License
Developed with pride for the Gujarati community. All rights reserved © 2026 Shree Samast Gujarati Samaj Trust.
