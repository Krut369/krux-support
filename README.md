# KRUX Finance - Customer Support System

A comprehensive dual chatbot system built with Next.js 14+, TypeScript, and Tailwind CSS for managing customer support conversations.

## 🎯 Features

### Customer Chatbot Interface (`/customer-chat`)
- **AI-Powered Bot**: Automated responses for common queries about loans, documents, and application status
- **Mobile-First Design**: Clean, responsive interface similar to WhatsApp/Telegram
- **Intelligent Conversation Flows**:
  - Loan application guidance (Business, Personal, MSME loans)
  - Document requirements and specifications
  - Application status tracking
  - Seamless escalation to human agents
- **Real-Time Updates**: Live message synchronization
- **Typing Indicators**: Visual feedback during bot responses
- **Message Timestamps**: Track conversation history

### Support Executive Dashboard (`/support-dashboard`)
- **Ticket Queue Management**: View and manage all customer conversations
- **Priority & Status Indicators**: Visual categorization of tickets
- **Real-Time Chat Interface**: Communicate with customers instantly
- **Quick Reply Templates**: Pre-written responses for common queries
- **Customer Information Panel**: View loan applications and customer history
- **Ticket Management Tools**:
  - Change ticket status (Active, Waiting, Resolved, Escalated)
  - Assign tickets to agents
  - Add internal notes (private, not visible to customers)
- **Search & Filter**: Find conversations by name, phone, or content
- **Response Time Tracking**: Monitor conversation updates

## 🛠️ Technology Stack

- **Framework**: Next.js 16 with TypeScript (App Router)
- **Styling**: Tailwind CSS 4
- **Forms**: React Hook Form with Zod validation
- **Icons**: Lucide React
- **State Management**: React Context API with useReducer pattern
- **Data Persistence**: localStorage (no backend required)
- **Authentication**: Mock authentication with sample users

## 🚀 Getting Started

### Prerequisites
- Node.js 20+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd krux-support
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🔐 Sample Credentials

### Customer Login (Phone Numbers)
- **Rahul Sharma**: +919876543210
- **Priya Patel**: +919876543211

### Agent Login (Usernames)
- **Amit Kumar**: amit.kumar (Support Agent)
- **Sneha Singh**: sneha.singh (Senior Agent)

## 📱 How to Use

### For Customers

1. Navigate to the **Customer Support** section on the home page
2. Enter your phone number (use sample credentials)
3. Start chatting with the AI bot:
   - Ask about loan types and eligibility
   - Check document requirements
   - Inquire about application status
   - Request to speak with a human agent
4. The bot provides instant responses and can escalate to an agent when needed

### For Support Agents

1. Navigate to the **Support Dashboard** section on the home page
2. Enter your username (use sample credentials)
3. View the ticket queue with all customer conversations
4. Select a conversation to view and respond
5. Use available tools:
   - **Quick Replies**: Select pre-written responses
   - **Customer Info**: View loan applications and history
   - **Status Management**: Update ticket status
   - **Internal Notes**: Add private notes for team reference
6. Search and filter conversations by status or keywords

## 🏗️ Project Structure

```
src/
├── app/
│   ├── customer-chat/       # Customer chat interface
│   ├── support-dashboard/   # Agent dashboard
│   ├── layout.tsx            # Root layout with providers
│   └── page.tsx              # Landing page
├── contexts/
│   ├── AuthContext.tsx       # Authentication state management
│   └── ChatContext.tsx       # Chat/conversation state management
├── lib/
│   ├── storage.ts            # localStorage utilities
│   └── botService.ts         # AI bot response logic
└── types/
    └── index.ts              # TypeScript type definitions
```

## 🎨 Key Features Implemented

- Customer chat interface with AI bot
- Support dashboard with ticket queue
- Mock authentication system
- Bot conversation flows (loans, documents, status)
- Real-time message synchronization (polling every 2 seconds)
- Quick reply templates for agents
- Customer information panel with loan history
- Internal notes functionality
- Search and filter capabilities
- Status and priority management
- Local storage persistence
- Responsive, mobile-first design
- Form validation with Zod
- Clean, professional UI with Tailwind CSS

## 🎁 Bonus Features

- **Quick Reply Templates**: Agents can select from pre-defined responses
- **Real-time Simulation**: Polling mechanism for live updates without websockets
- **Search Functionality**: Search through tickets and conversations
- **Customer History**: View loan applications and status
- **Priority Indicators**: Visual categorization of ticket urgency
- **Internal Notes**: Private notes for agent collaboration
- **Response Time Tracking**: Monitor conversation activity
- **Status Management**: Full lifecycle management of support tickets

## 📦 Build for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## 🚢 Deployment

The application can be deployed to any platform that supports Next.js:

- **Vercel** (Recommended): `vercel deploy`
- **Netlify**: Connect your Git repository
- **AWS Amplify**: Use the Next.js SSR template
- **Docker**: Build and deploy as a container

### Environment Variables

No environment variables required - the app uses localStorage for all data persistence.

## 🧪 Testing the Application

1. **As a Customer**:
   - Login with a sample phone number
   - Ask the bot: "I want to apply for a business loan"
   - Ask: "What documents do I need?"
   - Ask: "Check my application status"
   - Request: "I want to talk to an agent"

2. **As an Agent**:
   - Login with a sample username
   - View the ticket queue
   - Select a customer conversation
   - Use quick replies to respond
   - View customer loan applications
   - Add internal notes
   - Change ticket status to "Resolved"

## 🔄 Real-Time Synchronization

The application uses polling to simulate real-time updates:
- Customer chat polls for new messages every 1 second
- Agent dashboard polls for conversations every 2 seconds
- Changes in one interface are reflected in the other

## 📝 Data Persistence

All data is stored in localStorage:
- Conversations and messages
- User sessions
- Loan applications
- Agent notes

Data persists across browser sessions and survives page refreshes.

## 🎯 Future Enhancements

- Voice input using Web Speech API
- Dark/Light mode toggle
- File upload simulation for documents
- Customer satisfaction ratings
- Audio/visual notifications
- Performance metrics dashboard
- Export conversation history
- Multi-language support

## 📄 License

This project is created as a technical assessment for KRUX Finance.

## 👨‍💻 Developer

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS

---

**Note**: This is a demo application using mock authentication and localStorage. In production, implement proper authentication, backend APIs, and database storage.
# krux-support
