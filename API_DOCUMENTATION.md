# Shree Zalawadi Sahi Suthar Charitable Trust (શ્રી ઝાલાવાડી સાઈ સુથાર ચેરીટેબલ ટ્રસ્ટ) - API Documentation

## Base URL
```
http://localhost:5000/api
```

All requests expecting or sending JSON bodies should include:
`Content-Type: application/json`

Authenticated requests must include the JWT token in the `Authorization` header:
`Authorization: Bearer <jwt_token>`

---

## 1. Authentication & Users (`/api/auth`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Register new user and submit linked member profile (requires admin approval) |
| `POST` | `/api/auth/login` | Public | Unified login with Email, Member Code, or Mobile + password |
| `POST` | `/api/auth/member-login` | Public | Dedicated Member login with Member Code (`SMJ-2026-0001`), Phone, or Email |
| `POST` | `/api/auth/admin-login` | Public | Dedicated Administrator login (strictly verifies `super_admin`, `admin`, `committee` roles) |
| `POST` | `/api/auth/firebase-login` | Public | Firebase Google 1-Click Login (auto-creates member account or syncs existing) |
| `GET` | `/api/auth/me` | Private | Retrieve authenticated user details & linked member profile |
| `PUT` | `/api/auth/change-password` | Private | Change password for logged-in user |
| `GET` | `/api/auth/users` | Admin | List all registered user accounts with roles and statuses |
| `PUT` | `/api/auth/users/:id` | Admin | Update user role (`super_admin`, `admin`, `committee`, `member`) or account status |
| `DELETE` | `/api/auth/users/:id` | Admin | Delete a user account |

### Sample Login Request
```json
POST /api/auth/login
{
  "email": "admin@samastgujarati.org",
  "password": "Admin@123"
}
```

---

## 2. Member Directory (`/api/members`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/members` | Public* | Get members with search, filters (village, profession, education, blood group), pagination |
| `GET` | `/api/members/filters` | Public | Get distinct lists of villages, professions, educations, blood groups for dropdowns |
| `GET` | `/api/members/:id` | Public* | Get single member profile details |
| `POST` | `/api/members` | Private | Create member record (pending approval if not admin) |
| `PUT` | `/api/members/:id` | Private | Update member profile (self or admin) |
| `PUT` | `/api/members/:id/status` | Admin | Approve (`approved`) or Reject (`rejected`) member registration |
| `DELETE` | `/api/members/:id` | Admin | Delete member record |

*\*Note: Public requests automatically redact private phone and address unless the user is authenticated and member privacy settings permit it.*

---

## 3. Family Directory (`/api/families`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/families` | Public* | Get families with search, village filter, pagination |
| `GET` | `/api/families/:id` | Public* | Get single family by ID with member breakdown / tree |
| `POST` | `/api/families` | Private | Create new family record |
| `PUT` | `/api/families/:id` | Private | Update family head, address, or members |
| `DELETE` | `/api/families/:id` | Admin | Delete family record |

---

## 4. Events & Programs (`/api/events`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/events` | Public | List upcoming or past events, category filter |
| `GET` | `/api/events/:id` | Public | Get event details |
| `POST` | `/api/events/:id/register` | Public | Register for event / RSVP, returns registration pass code |
| `GET` | `/api/events/:id/attendees` | Admin | View registered attendees list for event |
| `POST` | `/api/events` | Admin | Create new event with date, time, venue, banner |
| `PUT` | `/api/events/:id` | Admin | Update event details |
| `DELETE` | `/api/events/:id` | Admin | Delete event |

---

## 5. News & Announcements (`/api/news`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/news` | Public | List news, announcements, circulars, besnu notices |
| `GET` | `/api/news/:id` | Public | Get news article details |
| `POST` | `/api/news` | Admin | Publish new announcement or obituary (besnu) notice |
| `PUT` | `/api/news/:id` | Admin | Update news article |
| `DELETE` | `/api/news/:id` | Admin | Delete news article |

---

## 6. Photo & Video Gallery (`/api/gallery`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/gallery` | Public | List photo gallery items (optional album/category filter) |
| `GET` | `/api/gallery/albums` | Public | Get unique albums list with photo counts |
| `POST` | `/api/gallery` | Admin | Add photo to an album |
| `PUT` | `/api/gallery/:id` | Admin | Update photo details or caption |
| `DELETE` | `/api/gallery/:id` | Admin | Delete photo |

---

## 7. Business Directory (`/api/businesses`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/businesses` | Public | List businesses (filter by category, search, city) |
| `GET` | `/api/businesses/:id` | Public | Get business profile |
| `POST` | `/api/businesses` | Private | Submit business listing (approved directly by admin, or pending for members) |
| `PUT` | `/api/businesses/:id` | Private | Update business profile (owner or admin) |
| `PUT` | `/api/businesses/:id/status` | Admin | Approve or reject business listing |
| `DELETE` | `/api/businesses/:id` | Private | Delete business listing |

---

## 8. Education & Student Achievements (`/api/education`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/education` | Public | List student achievements, toppers, rankers, awards |
| `POST` | `/api/education` | Private | Submit student achievement (reviewed by committee) |
| `PUT` | `/api/education/:id` | Admin | Update achievement details |
| `PUT` | `/api/education/:id/status` | Admin | Approve or reject achievement submission |
| `DELETE` | `/api/education/:id` | Admin | Delete achievement record |

---

## 9. Donations & Funds (`/api/donations`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/donations` | Public | Get donors honor roll (verified & opt-in consent only) |
| `GET` | `/api/donations/stats` | Public | Get campaign goals, amounts raised, donor statistics |
| `POST` | `/api/donations` | Public | Submit donation record (generates digital receipt number) |
| `PUT` | `/api/donations/:id/verify` | Admin | Verify received bank/UPI donation |
| `DELETE` | `/api/donations/:id` | Admin | Delete donation record |

---

## 11. Committee Management (`/api/committee`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/committee` | Public | List committee members (ordered by designation priority) |
| `POST` | `/api/committee` | Admin | Add new committee member |
| `PUT` | `/api/committee/:id` | Admin | Update committee member details |
| `DELETE` | `/api/committee/:id` | Admin | Remove committee member |

---

## 12. Contact & Grievances (`/api/contact`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/contact` | Public | Submit visitor inquiry or suggestion message |
| `GET` | `/api/contact` | Admin | List all received messages with statuses |
| `PUT` | `/api/contact/:id` | Admin | Update message status (`new`, `in_progress`, `resolved`) |
| `DELETE` | `/api/contact/:id` | Admin | Delete message |

---

## 13. Global Search (`/api/search`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/search?q=term` | Public | Unified real-time search across Members, Families, Businesses, Events, News, Achievements (bilingual Gujarati/English) |

---

## 14. Statistics & Metrics (`/api/stats`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/stats/public` | Public | Live counts for Homepage statistics counter |
| `GET` | `/api/stats/admin` | Admin | Detailed module KPIs and pending items count for Admin Dashboard |

---

## 15. File Upload (`/api/upload`)

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/upload` | Private | Accepts `multipart/form-data` with `image` field. Stores locally in `/uploads` or Cloudinary. |
