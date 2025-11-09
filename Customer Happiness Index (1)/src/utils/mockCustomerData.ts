export interface CustomerProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  accountAge: string;
  plan: string;
  lifetimeValue: number;
  churnRisk: number;
  currentSentiment: 'positive' | 'neutral' | 'negative';
  sentimentHistory: Array<{
    date: string;
    score: number;
  }>;
  recentFeedback: Array<{
    id: string;
    date: string;
    message: string;
    sentiment: 'positive' | 'neutral' | 'negative';
    category: string;
  }>;
  interactions: {
    total: number;
    support: number;
    billing: number;
    network: number;
  };
  journey: {
    stage: string;
    daysSinceActivation: number;
    upgradeOpportunity: boolean;
  };
}

export function getCustomerById(customerId: string): CustomerProfile {
  const customers: Record<string, CustomerProfile> = {
    'customer-1': {
      id: 'customer-1',
      name: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      phone: '+1 (555) 234-5678',
      location: 'New York, NY',
      accountAge: '2 years 4 months',
      plan: 'Magenta MAX',
      lifetimeValue: 3240,
      churnRisk: 15,
      currentSentiment: 'positive',
      sentimentHistory: [
        { date: '11/01', score: 78 },
        { date: '11/02', score: 82 },
        { date: '11/03', score: 85 },
        { date: '11/04', score: 88 },
        { date: '11/05', score: 90 },
        { date: '11/06', score: 89 },
        { date: '11/07', score: 92 },
      ],
      recentFeedback: [
        {
          id: 'fb-1',
          date: '2 min ago',
          message: 'The new 5G coverage in downtown is amazing! Loving the speed upgrade 🚀',
          sentiment: 'positive',
          category: 'Network Quality'
        },
        {
          id: 'fb-2',
          date: '3 days ago',
          message: 'Customer service was very helpful with my plan questions.',
          sentiment: 'positive',
          category: 'Customer Support'
        },
        {
          id: 'fb-3',
          date: '1 week ago',
          message: 'App could be more intuitive for checking data usage.',
          sentiment: 'neutral',
          category: 'App Experience'
        }
      ],
      interactions: {
        total: 8,
        support: 3,
        billing: 2,
        network: 3
      },
      journey: {
        stage: 'Active - Satisfied',
        daysSinceActivation: 874,
        upgradeOpportunity: true
      }
    },
    'customer-2': {
      id: 'customer-2',
      name: 'Michael Chen',
      email: 'mchen@email.com',
      phone: '+1 (555) 876-5432',
      location: 'Chicago, IL',
      accountAge: '11 months',
      plan: 'Magenta',
      lifetimeValue: 890,
      churnRisk: 78,
      currentSentiment: 'negative',
      sentimentHistory: [
        { date: '11/01', score: 85 },
        { date: '11/02', score: 82 },
        { date: '11/03', score: 75 },
        { date: '11/04', score: 68 },
        { date: '11/05', score: 55 },
        { date: '11/06', score: 48 },
        { date: '11/07', score: 35 },
      ],
      recentFeedback: [
        {
          id: 'fb-1',
          date: '5 min ago',
          message: 'Having issues with my bill. Got charged twice this month.',
          sentiment: 'negative',
          category: 'Billing'
        },
        {
          id: 'fb-2',
          date: '2 days ago',
          message: 'Network has been dropping calls frequently.',
          sentiment: 'negative',
          category: 'Network Quality'
        },
        {
          id: 'fb-3',
          date: '5 days ago',
          message: 'Waited 45 minutes to speak with support.',
          sentiment: 'negative',
          category: 'Customer Support'
        }
      ],
      interactions: {
        total: 12,
        support: 7,
        billing: 4,
        network: 1
      },
      journey: {
        stage: 'At Risk',
        daysSinceActivation: 334,
        upgradeOpportunity: false
      }
    },
    'customer-3': {
      id: 'customer-3',
      name: 'Emily Rodriguez',
      email: 'emily.r@email.com',
      phone: '+1 (555) 345-6789',
      location: 'Los Angeles, CA',
      accountAge: '5 months',
      plan: 'Essentials',
      lifetimeValue: 450,
      churnRisk: 32,
      currentSentiment: 'neutral',
      sentimentHistory: [
        { date: '11/01', score: 65 },
        { date: '11/02', score: 68 },
        { date: '11/03', score: 70 },
        { date: '11/04', score: 72 },
        { date: '11/05', score: 68 },
        { date: '11/06', score: 70 },
        { date: '11/07', score: 71 },
      ],
      recentFeedback: [
        {
          id: 'fb-1',
          date: '8 min ago',
          message: 'When is the new iPhone deal starting?',
          sentiment: 'neutral',
          category: 'General Inquiry'
        },
        {
          id: 'fb-2',
          date: '1 week ago',
          message: 'Service is okay, nothing special but gets the job done.',
          sentiment: 'neutral',
          category: 'General Feedback'
        }
      ],
      interactions: {
        total: 4,
        support: 1,
        billing: 1,
        network: 2
      },
      journey: {
        stage: 'Active - Neutral',
        daysSinceActivation: 152,
        upgradeOpportunity: true
      }
    }
  };

  // Return customer or default if not found
  return customers[customerId] || customers['customer-1'];
}
