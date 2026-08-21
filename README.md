# CampuSync - Smart Campus Operating System 🚀

![CampuSync SaaS Banner](public/auth-bg.jpg)

**CampuSync** is a full-stack, modern, responsive Next.js web application designed as an all-in-one Smart Campus Operating System. It integrates real-time geo-fencing, TOTP security QR attendance, civic-tech grievance ticketing with admin Kanban boards, canteen pre-ordering with digital token QR codes, academic report submission hubs, and campus events & sports trial registries.

---

## ✨ Core Modules & Features

### 1. 🔐 Unified Authentication & Role Simulation
- **Multi-Persona Access**: Instant switching between **Student**, **Faculty**, and **Admin / Management** views.
- **Example Demo Accounts**: 1-click auto-fill credentials for testing:
  - 🎓 **Student**: `alex.rivera@campusync.edu` (`STU-2024-889`)
  - 👨‍🏫 **Faculty**: `marcus.vance@campusync.edu` (`FAC-CS-04`)
  - 🛡️ **Admin**: `sarah.jenkins@campusync.edu` (`ADM-OPS-01`)
- **Registration Hub**: Registration workspace with real-time auto-generated Campus IDs.

### 2. 📍 Dynamic Geo-Fenced QR Attendance System
- **Faculty View**: Generates a dynamic 6-digit TOTP QR code refreshed every 10 seconds with a visual countdown timer ring, classroom GPS coordinate setup, radius adjustment (15m, 20m, 30m), and live student check-in logs.
- **Student View**: Camera QR scanner + simulated scanner fallback, device GPS capture (`navigator.geolocation`), Haversine distance calculator verifying distance $\le 20\text{m}$, and precision status badges.

### 3. 📚 Student Academic & Assignment Hub
- **Semester Progress Visualizer**: GPA tracker (3.88 / 4.0), credit breakdown, and subject completion progress bars.
- **Assignment Workspace**: Drag-and-drop file upload simulator (`.pdf`, `.zip`, `.py`, `.ipynb`), deadline countdowns, grade displays (96/100), and faculty rubrics.

### 4. 🛠️ Civic-Tech Maintenance & Grievance Ticketing
- **Issue Submission**: Report facility defects with photo evidence, campus location picker, category selector (*Infrastructure, Wi-Fi/IT, Electricity, Water, Hygiene*), and priority tags.
- **Admin Kanban Dashboard**: Interactive 3-column Kanban board (*Open*, *In Progress*, *Resolved*), technician assignment, status transition controls, and photo inspection modal.

### 5. 🍔 Campus Canteen Pre-Order & Digital Tokens
- **Gourmet Food Menu**: Interactive categories (*Breakfast, Lunch, Snacks, Beverages*), dietary indicators (*Veg / Non-Veg*), calories, prep time, price, search, and live cart drawer.
- **Digital Token Generator**: Instant scannable Token QR Code (`T-4091`) with live preparation time countdown tracker.

### 6. 🏆 Campus Events & Sports Hub
- **Events & Fests Calendar**: Upcoming Tech & Cultural fests with 1-click RSVP and instant Gate Pass QR Code generator modal.
- **Sports Trials Portal**: Real-time PTI department trial announcements (*Basketball, Cricket, Badminton*) with position selection.

---

## 🛠️ Technology Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS, CSS Glassmorphism, Custom Animations
- **Icons**: Lucide React (`lucide-react`)
- **Animations**: Framer Motion (`framer-motion`)
- **QR Generator**: `qrcode.react`
- **State & Storage**: React Context API + LocalStorage fallback
- **Effects**: `canvas-confetti`

---

## 🚀 Getting Started

1. **Clone the repository**:
   ```bash
   git clone https://github.com/aarjunr2006-web/smart-campus-os.git
   cd smart-campus-os
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to [http://localhost:3000](http://localhost:3000).

---

## 📜 License

This project is licensed under the MIT License.
