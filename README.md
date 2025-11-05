---

# **KRUX Finance – Customer Support System**

A dual chatbot platform built with **Next.js 14+, TypeScript, and Tailwind CSS**, designed to streamline customer support interactions through an **AI chatbot** and a **support executive dashboard**.

---

## **🎯 Core Features**

### **Customer Chatbot (`/customer-chat`)**

* AI-driven responses for loan queries, document info, and application status
* Real-time chat with typing indicators and timestamps
* Escalation to human agents
* Mobile-first, WhatsApp-style interface

### **Support Dashboard (`/support-dashboard`)**

* Manage all customer conversations with ticket status (Active, Waiting, Resolved, Escalated)
* Real-time chat and quick reply templates
* Customer info panel with loan history
* Internal notes (private) and priority indicators
* Search, filter, and response time tracking

---

## **🧩 Tech Stack**

* **Frontend:** Next.js 16 (App Router), TypeScript
* **Styling:** Tailwind CSS
* **Forms & Validation:** React Hook Form + Zod
* **State Management:** React Context + useReducer
* **Data:** LocalStorage (no backend)
* **Auth:** Mock login (sample users)

---

## **🧪 Testing Scenarios**

### **Customer**

* Login using sample phone numbers
* Chat with AI bot: loan guidance, document requirements, application status
* Escalate to an agent

### **Agent**

* Login using sample usernames
* Manage ticket queue and respond to customers
* Use quick replies, internal notes, and update ticket status

---

## **📂 Project Structure**

```
src/
├── app/                # Chat & dashboard routes
├── contexts/           # Auth & chat state
├── lib/                # Storage & bot logic
└── types/              # Type definitions
```

---

## **⚙️ Highlights**

* AI chatbot + agent dashboard
* Real-time message polling (1–2s)
* Search, filters, and priority tracking
* Local persistence via localStorage
* Responsive, mobile-first UI
* Zod validation and clean UI components

---
That will match exactly what you need to submit for your assignment.
