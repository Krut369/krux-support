export type UserRole = 'customer' | 'agent';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  phone?: string;
  username?: string;
  avatar?: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  content: string;
  timestamp: number;
  isBot?: boolean;
  isInternal?: boolean; // For agent-only notes
}

export interface Conversation {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  status: 'active' | 'waiting' | 'resolved' | 'escalated';
  priority: 'low' | 'medium' | 'high';
  category: 'loan_application' | 'document_requirements' | 'application_status' | 'general';
  assignedAgent?: string;
  createdAt: number;
  updatedAt: number;
  lastMessage?: string;
  unreadCount?: number;
}

export interface LoanApplication {
  id: string;
  customerId: string;
  type: 'business' | 'personal' | 'msme';
  status: 'pending' | 'under_review' | 'approved' | 'rejected';
  amount: number;
  appliedAt: number;
}

export interface QuickReply {
  id: string;
  title: string;
  content: string;
  category: string;
}

// Sample users
export const SAMPLE_CUSTOMERS: User[] = [
  {
    id: 'cust1',
    name: 'Rahul Sharma',
    role: 'customer',
    phone: '+919876543210',
  },
  {
    id: 'cust2',
    name: 'Priya Patel',
    role: 'customer',
    phone: '+919876543211',
  },
];

export const SAMPLE_AGENTS: User[] = [
  {
    id: 'agent1',
    name: 'Amit Kumar',
    role: 'agent',
    username: 'amit.kumar',
    avatar: 'AK',
  },
  {
    id: 'agent2',
    name: 'Sneha Singh',
    role: 'agent',
    username: 'sneha.singh',
    avatar: 'SS',
  },
];

export const QUICK_REPLIES: QuickReply[] = [
  {
    id: 'qr1',
    title: 'Welcome Message',
    content: 'Hello! Thank you for contacting KRUX Finance. How can I assist you today?',
    category: 'general',
  },
  {
    id: 'qr2',
    title: 'Document Requirements - Business Loan',
    content: 'For a Business Loan, you will need: 1) PAN Card, 2) Aadhar Card, 3) Business registration documents, 4) Last 6 months bank statements, 5) ITR for last 2 years, 6) GST registration certificate.',
    category: 'documents',
  },
  {
    id: 'qr3',
    title: 'Document Requirements - Personal Loan',
    content: 'For a Personal Loan, you will need: 1) PAN Card, 2) Aadhar Card, 3) Last 3 months salary slips, 4) Last 6 months bank statements, 5) Employment proof.',
    category: 'documents',
  },
  {
    id: 'qr4',
    title: 'Application Under Review',
    content: 'Your loan application is currently under review. Our team is carefully evaluating your documents and will get back to you within 2-3 business days.',
    category: 'status',
  },
  {
    id: 'qr5',
    title: 'Processing Time',
    content: 'The typical processing time for loan applications is 5-7 business days after all documents are submitted and verified.',
    category: 'general',
  },
];

