# CampusConnect 🎓

### Connecting Students, Teachers & Campus Life

CampusConnect is a college management and communication platform designed to bring students and teachers together in one centralized place.

It aims to solve the problem of scattered academic information by providing dedicated portals and a more organized digital experience.

## 🔗 Project Links

- **GitHub Repository:** [CampusConnect](https://github.com/sumedhagupta1610/CampusConnect)
- **Live Demo:** [View CampusConnect](https://6b0bf9ae47e67f74f6bf4f5e--splendorous-jelly-8d78b4.netlify.app/)
- **Demo Video:** [Watch Project Demo](https://youtu.be/CfCK8i5NQas)

## 🚀 Features

### 1. Homepage
- Simple and Advanced homepage designs.
- User-friendly navigation.
- Dedicated entry points for student and teacher portals.

### 2. Student Portal
- Student login interface with two design variants.
- Dedicated student dashboard.
- Different dashboard interface experiences.

### 3. Teacher Portal
- Teacher login interface with two design variants.
- Dedicated teacher dashboard.
- Separate interface experiences for comparison.

### 4. Flagsmith Integration

CampusConnect uses Flagsmith for feature flags and A/B experimentation.

Experiments are configured for:
- Homepage
- Student Login
- Teacher Login
- Student Dashboard
- Teacher Dashboard

Each experiment compares two variants:

- **Variant A – Simple:** Clean and basic interface.
- **Variant B – Advanced:** Enhanced visual design and user experience.

Traffic allocation is configured at 50% for each variant.

### 5. Event Tracking & Metrics

Custom events are used to monitor user interactions:

| Event | Purpose |
|---|---|
| `home_page_viewed` | Homepage engagement |
| `student_login_submitted` | Student login submissions |
| `teacher_login_submitted` | Teacher login submissions |
| `student_dashboard_section_opened` | Student dashboard engagement |
| `teacher_dashboard_section_opened` | Teacher dashboard engagement |

These events help evaluate engagement and support data-driven UI improvements.

## 🛠️ Tech Stack

- React.js
- JavaScript
- CSS
- Vite
- Flagsmith

## 💻 Run Locally

**1. Clone the repository**

```bash
git clone https://github.com/sumedhagupta1610/CampusConnect.git
```

**2. Open the project folder**

```bash
cd CampusConnect
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

Open the local URL shown in your terminal to explore CampusConnect.

Configure your Flagsmith environment key as required by the project's `src/main.jsx` before running the application with your own Flagsmith environment.

## 🧪 About the Experiment

The project explores how different interface designs can influence user engagement.

The hypothesis is that the Advanced interface may encourage better engagement compared to the Simple interface.

The experiments and custom events are configured through Flagsmith. The project demonstrates the experimentation setup and event tracking; further controlled testing is needed to establish a statistically significant winning variant.

## 📌 Project Note

CampusConnect is currently a frontend demonstration project showcasing student and teacher interfaces, feature flags, A/B testing, and event tracking. It does not currently implement a production backend or real authentication system.

---

**Built with ❤️ using React and Flagsmith.**