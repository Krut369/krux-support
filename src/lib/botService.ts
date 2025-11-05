import { getLoanApplications } from './storage';

interface BotResponse {
  message: string;
  suggestions?: string[];
  requiresAgent?: boolean;
}

const greetings = ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening', 'namaste'];
const loanKeywords = ['loan', 'apply', 'application', 'borrow', 'finance', 'credit'];
const documentKeywords = ['document', 'documents', 'papers', 'required', 'need', 'submit', 'upload'];
const statusKeywords = ['status', 'track', 'check', 'application status', 'where is my'];
const agentKeywords = ['agent', 'human', 'person', 'talk to someone', 'speak to agent', 'representative'];

export const getBotResponse = (message: string, customerId?: string): BotResponse => {
  const lowerMessage = message.toLowerCase().trim();

  if (greetings.some(greeting => lowerMessage.includes(greeting))) {
    return {
      message: "Hey! 👋 Thanks for reaching out to KRUX Finance!\n\nI'm your support bot (not a real person, but I try my best! 😊). I can help you with:\n\n• Loan applications\n• Document requirements\n• Application status\n• Pretty much any loan-related questions\n\nWhat's on your mind?",
      suggestions: ['I need a loan', 'What documents do I need?', 'Check my application', 'Talk to a human'],
    };
  }

  if (agentKeywords.some(keyword => lowerMessage.includes(keyword))) {
    return {
      message: "No problem! Let me get you connected with one of our support agents. They're way better at this than I am! 😄\n\nJust give me a sec...",
      requiresAgent: true,
    };
  }

  if (statusKeywords.some(keyword => lowerMessage.includes(keyword))) {
    if (customerId) {
      const applications = getLoanApplications(customerId);
      if (applications.length > 0) {
        const latestApp = applications[applications.length - 1];
        const statusMessages = {
          pending: 'is still pending. Our team will get to it soon, promise!',
          under_review: 'is being reviewed right now! Our team is going through your documents carefully.',
          approved: 'got APPROVED! 🎉 Congrats! Someone from our team will call you soon with the next steps.',
          rejected: 'didn\'t go through this time. I\'d recommend chatting with one of our agents to understand why and see what we can do.',
        };
        
        return {
          message: `Alright, let me check... \n\nYour application ${latestApp.id} for a ${latestApp.type} loan of ₹${latestApp.amount.toLocaleString('en-IN')} ${statusMessages[latestApp.status]}\n\nNeed more details?`,
          suggestions: ['What documents were needed?', 'Talk to an agent', 'Apply for another loan'],
        };
      }
    }
    
    return {
      message: "Hmm, I'll need your application ID to look that up. Do you have it handy?\n\nIf not, no worries! I can connect you with an agent who can find it for you.",
      suggestions: ['Talk to an agent', 'I don\'t have my application ID'],
    };
  }

  if (documentKeywords.some(keyword => lowerMessage.includes(keyword))) {
    let docMessage = "Ah yes, the documents! Let me break it down for you:\n\n";
    
    if (lowerMessage.includes('business') || lowerMessage.includes('msme')) {
      docMessage += "For Business/MSME Loans, you'll need:\n";
      docMessage += "1. PAN Card (yours)\n";
      docMessage += "2. Aadhar Card (yep, this one too)\n";
      docMessage += "3. Business registration documents\n";
      docMessage += "4. Last 6 months bank statements\n";
      docMessage += "5. ITR for last 2 years\n";
      docMessage += "6. GST registration certificate\n";
      docMessage += "7. Business address proof\n\n";
      docMessage += "Make sure everything's clearly scanned and in PDF format. Blurry photos won't work! 📄";
    } else if (lowerMessage.includes('personal')) {
      docMessage += "For Personal Loans, you'll need:\n";
      docMessage += "1. PAN Card\n";
      docMessage += "2. Aadhar Card\n";
      docMessage += "3. Last 3 months salary slips\n";
      
      docMessage += "4. Last 6 months bank statements\n";
      docMessage += "5. Employment proof (appointment letter works)\n";
      docMessage += "6. Address proof\n\n";
      docMessage += "Everything should be clear PDFs. No photos of photos please! 😊";
    } else {
      docMessage += "Business/MSME: PAN, Aadhar, Business docs, Bank statements, ITR, GST stuff\n\n";
      docMessage += "Personal Loan: PAN, Aadhar, Salary slips, Bank statements, Employment proof\n\n";
      docMessage += "Which one are you thinking about?";
    }
    
    return {
      message: docMessage,
      suggestions: ['Business loan please', 'Personal loan', 'Let me talk to someone'],
    };
  }

  if (loanKeywords.some(keyword => lowerMessage.includes(keyword))) {
    return {
      message: "Cool! Looking for a loan? We've got you covered. Here's what we offer:\n\n1. Business Loan 💼\n• Amount: ₹1L - ₹2Cr\n• Interest: Starting at 12% p.a.\n• Tenure: Up to 5 years\n\n 2. Personal Loan  🏠\n• Amount: ₹50K - ₹20L\n• Interest: Starting at 10.5% p.a.\n• Tenure: Up to 3 years\n\n3. MSME Loan  🏭\n• Amount: ₹1L - ₹1Cr\n• Interest: Starting at 11% p.a.\n• Tenure: Up to 5 years\n\nWhich one sounds good to you?",
      suggestions: ['Business loan', 'Personal loan', 'MSME loan', 'What docs do I need?'],
    };
  }

  if (lowerMessage.includes('business')) {
    return {
      message: "Business loan it is! Here's what you need to know:\n\n Who's eligible? \n• Your business should be running for at least 2 years\n• Annual turnover of ₹10 lakhs minimum\n• Decent credit score (650+)\n\n What's the process?\n1. Fill out the application (it's pretty straightforward)\n2. Upload your documents\n3. We review everything (takes 2-3 days)\n4. If approved, money's in your account in 5-7 days 💰\n\nWant to know what documents you'll need?",
      suggestions: ['Yes, show me docs', 'Talk to an agent', 'Am I eligible?'],
    };
  }

  if (lowerMessage.includes('personal')) {
    return {
      message: "Personal loan - got it! Here's the deal:\n\nEligibility:*\n• Age between 21-60 years\n• Monthly income of at least ₹25,000\n• Should be employed for 1+ year\n• Credit score above 650\n\nHow it works:\n1. Fill the application (quick & easy)\n2. Submit your documents\n3. We verify everything (1-2 days)\n4. Approved? Money arrives in 3-5 days! 🎉\n\nNeed more info?",
      suggestions: ['What docs needed?', 'Talk to someone', 'Check if I qualify'],
    };
  }

  return {
    message: "Hmm, I'm not quite sure what you're asking about. 🤔\n\nI'm best at helping with loan stuff, documents, and application status. Could you rephrase that?\n\nOr if you want, I can just connect you with one of our agents - they're better at handling tricky questions!",
    suggestions: ['Tell me about loans', 'What documents?', 'Application status', 'Get me an agent'],
  };
};

