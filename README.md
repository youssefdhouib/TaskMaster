# 📝 TaskMaster - Personal Task Management System

TaskMaster is a full-stack web application designed to help users organize their daily tasks efficiently. It features a modern, responsive interface and a robust secure backend.

---

## ✨ Key Features

- **🔐 Secure Authentication**: JWT-based login and registration system.
- **📊 Interactive Dashboard**: Visual statistics and progress tracking.
- **✅ Task Management**: Full CRUD operations for tasks (Create, Read, Update, Delete).
- **🏷️ Categorization**: Organize tasks into custom categories (Work, Personal, Study, etc.).
- **🚦 Priority & Status**: Track tasks using Priorities (High, Medium, Low) and Statuses (To Do, In Progress, Done).
- **🔍 Search & Filter**: Find tasks quickly by title, category, or status.
- **📱 Responsive Design**: Optimized for both desktop and mobile devices.

---

## 🛠️ Technology Stack

### Backend
- **Framework**: Spring Boot 2.7+
- **Security**: Spring Security & JWT (JSON Web Tokens)
- **Database**: MySQL 8.0
- **Data Access**: Spring Data JPA / Hibernate
- **Build Tool**: Maven

### Frontend
- **Library**: React 19
- **Build Tool**: Vite
- **Styling**: TailwindCSS
- **Icons**: Lucide React
- **Notifications**: React-Toastify
- **Navigation**: React Router DOM

---

## 🚀 Getting Started

### Prerequisites
- **Java**: JDK 17 or higher
- **Node.js**: v18 or higher
- **MySQL Server**: Running on localhost:3306

### 1. Database Setup
Create a database named `gestion_taches` in your MySQL server:
```sql
CREATE DATABASE gestion_taches;
```

### 2. Backend Configuration
Update `backend/src/main/resources/application.properties` with your MySQL credentials:
```properties
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD
```

### 3. Running the Application

#### Backend
```bash
cd backend
./mvnw spring-boot:run
```
The API will be available at `http://localhost:8081`.

#### Frontend
```bash
cd frontend
npm install
npm run dev
```
The application will be available at `http://localhost:5173`.

---

## 🏗️ Architecture

The project follows a modular N-Tier architecture:
- **Presentation**: React components and context providers for state management.
- **API (Controllers)**: RESTful endpoints for frontend-backend communication.
- **Business (Services)**: Core logic, security checks, and data orchestration.
- **Data (Repositories)**: Interface with MySQL using JPA/Hibernate.

---

## 👤 Author
**Youssef Dhouib**
- GitHub: [@youssefdhouib](https://github.com/youssefdhouib)

---
*Created for Academic Project - 2026*
