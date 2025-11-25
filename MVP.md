# **📘 MVP Specification — SaaS Launch Video Platform**

## **Overview**

A lightweight platform where SaaS founders submit their **launch videos** (YouTube or X/Twitter URLs) via a form.
The platform embeds these videos, displays them publicly, and offers a **one-time paid dataset** containing all submissions.

This document covers features, architecture, data schema, flow, and tech stack.

---

# **1. 🎯 Goal of the MVP**

Validate two things:

1. **Founders are willing to submit their SaaS launch videos.**
2. **Users are willing to pay for curated SaaS metadata.**

We focus only on:

* Collect → Display → Sell data

No profile system, no social features.

---

# **2. 👥 User Roles**

### **1. Founders**

* Submit launch video + metadata via a Tally form.

### **2. Data Buyers**

* Purchase one-time dataset export.

---

# **3. 🚀 MVP Features**

## **3.1. Tally Form Submission (External)**

Founders submit:

* `product_name`
* `video_url` (YouTube or X)
* `one_liner`
* `category / idea_space`
* `target_audience`
* `founder_name`
* `website_url`
* `pricing_model` (free, paid, freemium)
* `launch_date`
* `email` (optional)

**Why Tally?**
Fastest way to collect data.
**Flow:** Tally → Google Sheets (Raw) → Manual Review → Google Sheets (Approved) → CSV Export → DB Import.

---

## **3.2. Public Feed (Frontend)**

* Displays all approved SaaS launch videos.
* Shows:

  * thumbnail (generated via source platform)
  * product name
  * category
  * founder name
* Sorted by newest first.

**No search, no filters in MVP.**

---

## **3.3. SaaS Detail Page**

Each SaaS has its own page:

* Embedded video
* One-line pitch
* Metadata
* Website link
* Category, TG, pricing

## Embedding Support:

* YouTube
* X (via tweet embed)
* Vimeo (optional)
* Loom (optional)

Platform auto-detects URL type.

---

## **3.4. One-Time Paid Plan**

---

## **3.5. Basic Landing Page**

Sections:

* Hero section (what the platform does)
* “Submit Launch Video” → Tally link
* Featured 6–12 videos
* Value proposition

---

# **4. 🧪 Out of Scope (Not in MVP)**

These features will NOT be included for first release:

* User login/signup
* Upvotes / likes
* Comments
* Subscription model
* Search or filters
* SaaS categories page
* Analytics dashboard
* API access
* Founder profile pages
* Newsletter system

We keep the MVP lean.

---

# **5. 🏗️ Architecture (MVP)**

## **Frontend (React)**

* React + Vite or CRA
* Routing library: React Router
* Components:

  * HomeFeed
  * DetailPage
  * VideoEmbed

---

## **Backend (Node.js)**

* Node.js + Express
* **CSV Import Script** (for admin to sync DB)
* Dataset export endpoint

---

## **Database (PostgreSQL)**

Tables:

### **1. `saas_projects`**

| Field           | Type      | Description           |
| --------------- | --------- | --------------------- |
| id              | uuid      | primary key           |
| product_name    | text      | name                  |
| video_url       | text      | YouTube/X/Loom/etc    |
| video_type      | text      | youtube / x / unknown |
| pitch           | text      | one-liner             |
| category        | text      | idea space            |
| target_audience | text      | TG                    |
| founder_name    | text      | founder               |
| website_url     | text      | link                  |
| pricing_model   | text      | free/paid             |
| launch_date     | date      | optional              |
| approved        | boolean   | default false         |
| created_at      | timestamp | auto                  |

---

### **2. `admin_users`**

(Removed)

---

### **3. `payments`**

(Removed)

---

# **6. 🎞️ Video Embedding Logic**

### Detect platform:

* If URL contains `youtube.com` or `youtu.be` → YouTube embed
* If URL contains `x.com` or `twitter.com` → X embed
* Else → render generic iframe or error

### YouTube iframe:

```
https://www.youtube.com/embed/VIDEO_ID
```

### X embed:

```
<blockquote class="twitter-tweet">
  <a href="LINK"></a>
</blockquote>
<script async src="https://platform.twitter.com/widgets.js"></script>
```

No API keys needed.

---

# **7. 💰 Payment Flow (Stripe)**

(Removed)

---

# **8. 📄 Dataset Export**

Format: `.csv` or `.json`

Fields included:

* Product name
* Video URL
* Category
* TG
* Founder
* Website
* Pricing model
* Launch date
* Created date

Admin can export entire DB.

---

# **9. 📦 Folder Structure**

```
project/
│
├── backend/
│   ├── src/
│   │   ├── index.js
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   └── db/
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── README.md
└── MVP.md
```

---

# **10. 🧩 Tech Stack Summary**

### **Frontend**

* React
* React Router
* Tailwind CSS (optional)
* Axios

### **Backend**

* Node.js (Express)
* PostgreSQL (node-pg)

### **Hosting**

* Frontend → Vercel/Netlify
* Backend → Railway / Render
* Database → Neon / Supabase (PG)

---

# **11. 📌 Next Steps**

I can also create:

✓ database schema in SQL
✓ API routes list
✓ VideoEmbed React component
✓ Tally → webhook JSON example
✓ Admin panel architecture

Just tell me which one you want next.
