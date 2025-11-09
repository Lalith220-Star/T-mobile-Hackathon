interface MockData {
  metrics: {
    happinessScore: { label: string; value: number; change: number };
    positiveSentiment: { label: string; value: number; change: number };
    neutralSentiment: { label: string; value: number; change: number };
    negativeSentiment: { label: string; value: number; change: number };
    responseRate: { label: string; value: number; change: number };
    issuesResolved: { label: string; value: number; change: number };
  };
  sentimentTrend: Array<{
    time: string;
    happiness: number;
    positive: number;
    neutral: number;
    negative: number;
  }>;
  networkMetrics: {
    metrics: Array<{
      category: string;
      performance: number;
      target: number;
    }>;
    avgSpeed: number;
    uptime: number;
    callQuality: number;
  };
  alerts: Array<{
    id: string;
    severity: 'critical' | 'warning' | 'info';
    title: string;
    description: string;
    region: string;
    timestamp: string;
  }>;
  liveFeed: Array<{
    id: string;
    type: 'positive' | 'neutral' | 'negative';
    message: string;
    location: string;
    timestamp: string;
  }>;
  regions: Array<{
    name: string;
    happinessScore: number;
    change: number;
    totalFeedback: number;
    topIssue?: string;
  }>;
  aiInsights: Array<{
    id: string;
    type: 'prediction' | 'recommendation' | 'opportunity' | 'risk';
    title: string;
    description: string;
    impact: 'high' | 'medium' | 'low';
    confidence: number;
    action?: string;
  }>;
  emotions: Array<{
    emotion: string;
    current: number;
    previous: number;
  }>;
  dominantEmotion: string;
  emotionalVolatility: number;
  trendingTopics: Array<{
    id: string;
    keyword: string;
    mentions: number;
    sentiment: 'positive' | 'neutral' | 'negative';
    change: number;
    relatedIssues?: string[];
  }>;
  journeyStages: Array<{
    stage: string;
    icon: string;
    happinessScore: number;
    volume: number;
    topComplaint?: string;
    topPraise?: string;
  }>;
  benchmarkData: Array<{
    category: string;
    'T-Mobile': number;
    'Industry Avg': number;
    'Top Performer': number;
  }>;
  industryRanking: number;
  totalCompetitors: number;
  actions: Array<{
    id: string;
    title: 'Resolve Chicago Network Issues' | 'Launch Midwest Retention Campaign' | 'Implement 24/7 Chat Support' | 'Premium Plan Upsell Campaign';
    priority: 'high' | 'medium' | 'low';
    status: 'pending' | 'in-progress' | 'completed';
    assignedTo: string;
    dueDate: string;
    impact: string;
    progress: number;
  }>;
  geoRegions: Array<{
    id: string;
    name: string;
    state: string;
    x: number;
    y: number;
    sentiment: number;
    trend: number;
    issues: number;
    activeCustomers: number;
    topIssue?: string;
  }>;
  predictiveAlerts: Array<{
    id: string;
    type: 'churn' | 'issue_escalation' | 'opportunity' | 'network';
    title: string;
    prediction: string;
    probability: number;
    timeframe: string;
    impact: {
      customers: number;
      revenue?: number;
    };
    preventionActions: string[];
    currentTrend: number;
  }>;
  momentsOfDelight: Array<{
    id: string;
    customerName: string;
    message: string;
    rating: number;
    timestamp: string;
    category: string;
    employeeInvolved?: string;
    viralPotential: number;
  }>;
  escalationCases: Array<{
    id: string;
    customerId: string;
    customerName: string;
    issue: string;
    severity: 'critical' | 'high' | 'medium';
    status: 'pending' | 'in-progress' | 'resolved' | 'escalated';
    createdBy: string;
    assignedTo?: string;
    createdAt: string;
    timeElapsed: string;
    description: string;
    customerSentiment: 'angry' | 'frustrated' | 'concerned';
    attemptedResolutions: string[];
  }>;
  totalFeedback: number;
  eventsPerMinute: number;
  isStreaming: boolean;
}

const feedbackMessages = {
  positive: [
    "Amazing 5G speeds in my area! Faster than ever.",
    "Customer service resolved my issue in minutes. Very happy!",
    "Love the new unlimited plan - great value for money.",
    "Network coverage has improved significantly.",
    "Best mobile experience I've had with any carrier.",
    "The T-Mobile Tuesday deals are awesome!",
    "Switching to T-Mobile was the best decision.",
    "Crystal clear call quality, no drops at all."
  ],
  neutral: [
    "Average service, nothing exceptional.",
    "Pricing is okay, could be better.",
    "Network works fine in most places.",
    "Customer support was helpful but took a while.",
    "Happy with the service overall, minor issues.",
    "Good coverage in urban areas.",
    "Plan features are adequate for my needs."
  ],
  negative: [
    "Experiencing network outages in downtown area.",
    "Billing issues not resolved after multiple calls.",
    "Poor signal strength in my neighborhood.",
    "Data speeds are slower than advertised.",
    "Long wait times to reach customer support.",
    "Network congestion during peak hours.",
    "Unexpected charges on my bill this month."
  ]
};

const locations = [
  'New York, NY', 'Los Angeles, CA', 'Chicago, IL', 'Houston, TX', 
  'Phoenix, AZ', 'Philadelphia, PA', 'San Antonio, TX', 'San Diego, CA',
  'Dallas, TX', 'San Jose, CA', 'Austin, TX', 'Jacksonville, FL',
  'Seattle, WA', 'Denver, CO', 'Boston, MA', 'Portland, OR'
];

const issues = [
  'Network Speed', 'Call Quality', 'Billing', 'Coverage', 'Customer Service'
];

function getRandomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function getRandomNumber(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateTimeLabels(count: number): string[] {
  const labels: string[] = [];
  const now = new Date();
  
  for (let i = count - 1; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 3600000);
    labels.push(time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
  }
  
  return labels;
}

export function generateMockData(): MockData {
  const timeLabels = generateTimeLabels(24);
  
  return {
    metrics: {
      happinessScore: { label: 'Overall Happiness', value: 82, change: 3.20 },
      positiveSentiment: { label: 'Positive Feedback', value: 67, change: 5.10 },
      neutralSentiment: { label: 'Neutral Feedback', value: 21, change: -2.30 },
      negativeSentiment: { label: 'Negative Feedback', value: 12, change: -2.80 },
      responseRate: { label: 'Response Rate', value: 94, change: 1.50 },
      issuesResolved: { label: 'Issues Resolved', value: 88, change: 4.20 }
    },
    sentimentTrend: timeLabels.map(time => ({
      time,
      happiness: getRandomNumber(75, 90),
      positive: getRandomNumber(60, 75),
      neutral: getRandomNumber(15, 30),
      negative: getRandomNumber(5, 15)
    })),
    networkMetrics: {
      metrics: [
        { category: '5G Speed', performance: 95, target: 100 },
        { category: 'LTE Speed', performance: 88, target: 95 },
        { category: 'Coverage', performance: 92, target: 98 },
        { category: 'Latency', performance: 85, target: 90 },
        { category: 'Reliability', performance: 94, target: 99 }
      ],
      avgSpeed: 187,
      uptime: 99.7,
      callQuality: 96
    },
    alerts: [
      {
        id: '1',
        severity: 'warning',
        title: 'Elevated Complaints in Chicago',
        description: '15% increase in network speed complaints detected',
        region: 'Midwest',
        timestamp: '5 min ago'
      },
      {
        id: '2',
        severity: 'info',
        title: 'Positive Sentiment Spike',
        description: 'Customer satisfaction up 8% after recent promotion',
        region: 'West Coast',
        timestamp: '12 min ago'
      },
      {
        id: '3',
        severity: 'critical',
        title: 'Network Issue Detected',
        description: 'Multiple users reporting connectivity issues',
        region: 'Northeast',
        timestamp: '18 min ago'
      }
    ],
    liveFeed: Array.from({ length: 10 }, (_, i) => {
      const types: Array<'positive' | 'neutral' | 'negative'> = ['positive', 'negative', 'neutral'];
      const type = getRandomElement(types);
      const minutesAgo = i + 1;
      
      return {
        id: `feed-${Date.now()}-${i}`,
        type,
        message: getRandomElement(feedbackMessages[type]),
        location: getRandomElement(locations),
        timestamp: `${minutesAgo} min ago`
      };
    }),
    regions: [
      { name: 'Northeast', happinessScore: 85, change: 2.40, totalFeedback: 15234, topIssue: 'Call Quality' },
      { name: 'Southeast', happinessScore: 81, change: 3.10, totalFeedback: 12456, topIssue: 'Coverage' },
      { name: 'Midwest', happinessScore: 78, change: -1.80, totalFeedback: 9876, topIssue: 'Network Speed' },
      { name: 'Southwest', happinessScore: 83, change: 4.20, totalFeedback: 11234, topIssue: 'Billing' },
      { name: 'West Coast', happinessScore: 87, change: 5.60, totalFeedback: 18765, topIssue: 'Customer Service' }
    ],
    aiInsights: [
      {
        id: 'ai-1',
        type: 'prediction',
        title: 'Churn Risk Prediction',
        description: 'AI models predict 8.5% increase in customer churn in Midwest region within next 30 days',
        impact: 'high',
        confidence: 87,
        action: 'Deploy targeted retention campaign with personalized offers'
      },
      {
        id: 'ai-2',
        type: 'recommendation',
        title: 'Optimize Support Hours',
        description: 'Analysis shows 23% of frustrated customers contact support outside business hours',
        impact: 'medium',
        confidence: 92,
        action: 'Extend chat support to 24/7 or add AI-powered chatbot'
      },
      {
        id: 'ai-3',
        type: 'opportunity',
        title: 'Premium Plan Upsell Opportunity',
        description: 'Identified 12,400 customers with high data usage on basic plans',
        impact: 'high',
        confidence: 94,
        action: 'Launch personalized upsell campaign highlighting 5G benefits'
      }
    ],
    emotions: [
      { emotion: 'Joy', current: 68, previous: 62 },
      { emotion: 'Trust', current: 72, previous: 70 },
      { emotion: 'Frustration', current: 18, previous: 22 },
      { emotion: 'Disappointment', current: 12, previous: 15 },
      { emotion: 'Excitement', current: 45, previous: 38 },
      { emotion: 'Concern', current: 25, previous: 30 }
    ],
    dominantEmotion: 'Trust',
    emotionalVolatility: 28,
    trendingTopics: [
      {
        id: 'topic-1',
        keyword: '5G Speed',
        mentions: 8432,
        sentiment: 'positive',
        change: 23,
        relatedIssues: ['Coverage', 'Urban Areas']
      },
      {
        id: 'topic-2',
        keyword: 'Billing Error',
        mentions: 3241,
        sentiment: 'negative',
        change: -12,
        relatedIssues: ['Overcharge', 'Support']
      },
      {
        id: 'topic-3',
        keyword: 'Customer Service',
        mentions: 5678,
        sentiment: 'positive',
        change: 18,
        relatedIssues: ['Response Time', 'Helpful']
      },
      {
        id: 'topic-4',
        keyword: 'Network Outage',
        mentions: 2156,
        sentiment: 'negative',
        change: 45,
        relatedIssues: ['Downtime', 'Chicago']
      },
      {
        id: 'topic-5',
        keyword: 'T-Mobile Tuesday',
        mentions: 6789,
        sentiment: 'positive',
        change: 8,
        relatedIssues: ['Rewards', 'Deals']
      }
    ],
    journeyStages: [
      {
        stage: 'Shopping',
        icon: 'shopping',
        happinessScore: 78,
        volume: 45230,
        topPraise: 'Easy plan comparison',
        topComplaint: 'Too many options'
      },
      {
        stage: 'Activation',
        icon: 'activation',
        happinessScore: 82,
        volume: 23450,
        topPraise: 'Quick setup process',
        topComplaint: 'SIM card delays'
      },
      {
        stage: 'Network Usage',
        icon: 'usage',
        happinessScore: 85,
        volume: 156780,
        topPraise: 'Fast 5G speeds',
        topComplaint: 'Rural coverage gaps'
      },
      {
        stage: 'Billing',
        icon: 'billing',
        happinessScore: 71,
        volume: 34560,
        topPraise: 'Clear invoice',
        topComplaint: 'Unexpected charges'
      },
      {
        stage: 'Support',
        icon: 'support',
        happinessScore: 79,
        volume: 28940,
        topPraise: 'Helpful agents',
        topComplaint: 'Long wait times'
      },
      {
        stage: 'Renewal',
        icon: 'location',
        happinessScore: 88,
        volume: 19870,
        topPraise: 'Loyalty rewards',
        topComplaint: 'Limited upgrade options'
      }
    ],
    benchmarkData: [
      { category: 'Customer Satisfaction', 'T-Mobile': 82, 'Industry Avg': 74, 'Top Performer': 89 },
      { category: 'Network Quality', 'T-Mobile': 88, 'Industry Avg': 83, 'Top Performer': 92 },
      { category: 'Value for Money', 'T-Mobile': 85, 'Industry Avg': 76, 'Top Performer': 87 },
      { category: 'Customer Service', 'T-Mobile': 79, 'Industry Avg': 72, 'Top Performer': 91 },
      { category: 'Innovation', 'T-Mobile': 91, 'Industry Avg': 78, 'Top Performer': 93 }
    ],
    industryRanking: 2,
    totalCompetitors: 8,
    actions: [
      {
        id: 'action-1',
        title: 'Resolve Chicago Network Issues',
        priority: 'high',
        status: 'in-progress',
        assignedTo: 'Network Operations Team',
        dueDate: 'Today, 5 PM',
        impact: 'Affects 15,000+ customers',
        progress: 65
      },
      {
        id: 'action-2',
        title: 'Launch Midwest Retention Campaign',
        priority: 'high',
        status: 'pending',
        assignedTo: 'Marketing Team',
        dueDate: 'Nov 12',
        impact: 'Prevent est. $2.3M churn',
        progress: 0
      },
      {
        id: 'action-3',
        title: 'Implement 24/7 Chat Support',
        priority: 'medium',
        status: 'in-progress',
        assignedTo: 'Customer Experience Team',
        dueDate: 'Nov 20',
        impact: 'Improve response rate by 23%',
        progress: 40
      },
      {
        id: 'action-4',
        title: 'Premium Plan Upsell Campaign',
        priority: 'medium',
        status: 'pending',
        assignedTo: 'Sales Team',
        dueDate: 'Nov 15',
        impact: 'Est. $1.8M revenue opportunity',
        progress: 0
      }
    ],
    geoRegions: [
      { id: 'ny', name: 'New York City', state: 'NY', x: 680, y: 180, sentiment: 85, trend: 2.30, issues: 3, activeCustomers: 45230, topIssue: 'Network congestion' },
      { id: 'la', name: 'Los Angeles', state: 'CA', x: 120, y: 280, sentiment: 82, trend: 3.10, issues: 4, activeCustomers: 38940, topIssue: 'Billing questions' },
      { id: 'chi', name: 'Chicago', state: 'IL', x: 520, y: 200, sentiment: 68, trend: -2.80, issues: 12, activeCustomers: 28760, topIssue: 'Network speed' },
      { id: 'hou', name: 'Houston', state: 'TX', x: 420, y: 360, sentiment: 79, trend: 1.50, issues: 5, activeCustomers: 22450, topIssue: 'Coverage gaps' },
      { id: 'phx', name: 'Phoenix', state: 'AZ', x: 200, y: 320, sentiment: 88, trend: 4.20, issues: 2, activeCustomers: 18670, topIssue: 'None' },
      { id: 'phi', name: 'Philadelphia', state: 'PA', x: 660, y: 200, sentiment: 81, trend: 1.80, issues: 4, activeCustomers: 19340, topIssue: 'Support wait time' },
      { id: 'sa', name: 'San Antonio', state: 'TX', x: 380, y: 380, sentiment: 83, trend: 2.90, issues: 3, activeCustomers: 17230, topIssue: 'Plan pricing' },
      { id: 'sd', name: 'San Diego', state: 'CA', x: 100, y: 300, sentiment: 87, trend: 3.70, issues: 2, activeCustomers: 21560, topIssue: 'None' },
      { id: 'dal', name: 'Dallas', state: 'TX', x: 440, y: 340, sentiment: 80, trend: 2.10, issues: 4, activeCustomers: 24780, topIssue: 'Network reliability' },
      { id: 'sea', name: 'Seattle', state: 'WA', x: 90, y: 80, sentiment: 89, trend: 5.20, issues: 1, activeCustomers: 19870, topIssue: 'None' },
      { id: 'bos', name: 'Boston', state: 'MA', x: 700, y: 160, sentiment: 84, trend: 2.60, issues: 3, activeCustomers: 20340, topIssue: 'International roaming' },
      { id: 'atl', name: 'Atlanta', state: 'GA', x: 600, y: 320, sentiment: 78, trend: 0.80, issues: 6, activeCustomers: 22130, topIssue: 'Customer service' }
    ],
    predictiveAlerts: [
      {
        id: 'pred-1',
        type: 'churn',
        title: 'High Churn Risk Detected - Chicago Metro',
        prediction: 'AI models predict 12.3% increase in customer churn in Chicago area within next 48 hours',
        probability: 87,
        timeframe: 'Next 48 hours',
        impact: {
          customers: 3540,
          revenue: 2100000
        },
        preventionActions: [
          'Deploy targeted retention offers to at-risk customers',
          'Increase customer service capacity in Chicago',
          'Send proactive network improvement updates'
        ],
        currentTrend: -2.80
      },
      {
        id: 'pred-2',
        type: 'issue_escalation',
        title: 'Network Issue Likely to Escalate',
        prediction: 'Current network complaints in Northeast region show pattern consistent with major outage precursor',
        probability: 73,
        timeframe: 'Next 24 hours',
        impact: {
          customers: 8200
        },
        preventionActions: [
          'Alert network operations team immediately',
          'Prepare customer communication templates',
          'Increase monitoring frequency in affected areas'
        ],
        currentTrend: 3.20
      },
      {
        id: 'pred-3',
        type: 'opportunity',
        title: 'Premium Plan Upsell Window',
        prediction: 'High data usage patterns indicate 15,600 customers ready for premium plan upgrade',
        probability: 91,
        timeframe: 'Next 7 days',
        impact: {
          customers: 15600,
          revenue: 4200000
        },
        preventionActions: [
          'Launch personalized upsell campaign',
          'Highlight 5G benefits and unlimited data',
          'Offer limited-time upgrade incentive'
        ],
        currentTrend: 5.40
      },
      {
        id: 'pred-4',
        type: 'network',
        title: 'Capacity Constraint Forecast',
        prediction: 'Network capacity in Los Angeles will reach 92% during evening hours this weekend',
        probability: 79,
        timeframe: 'This weekend',
        impact: {
          customers: 12400
        },
        preventionActions: [
          'Deploy additional network resources',
          'Enable traffic load balancing',
          'Prepare customer notifications about optimal usage times'
        ],
        currentTrend: 1.20
      }
    ],
    momentsOfDelight: [
      {
        id: 'delight-1',
        customerName: 'John Doe',
        message: 'Great service and fast support! Highly recommend T-Mobile.',
        rating: 5,
        timestamp: '10 min ago',
        category: 'Customer Service',
        employeeInvolved: 'Sarah Johnson',
        viralPotential: 85
      },
      {
        id: 'delight-2',
        customerName: 'Jane Smith',
        message: 'Love the new 5G plan! Speeds are amazing.',
        rating: 5,
        timestamp: '20 min ago',
        category: 'Network Quality',
        viralPotential: 78
      }
    ],
    escalationCases: [
      {
        id: 'esc-1',
        customerId: 'C12345',
        customerName: 'Alice Johnson',
        issue: 'Network outages in downtown area',
        severity: 'critical',
        status: 'in-progress',
        createdBy: 'Support Team',
        assignedTo: 'Network Operations Team',
        createdAt: '10 min ago',
        timeElapsed: '10 min',
        description: 'Multiple users reporting connectivity issues in downtown area.',
        customerSentiment: 'angry',
        attemptedResolutions: ['Restarted router', 'Checked network settings']
      },
      {
        id: 'esc-2',
        customerId: 'C67890',
        customerName: 'Bob Smith',
        issue: 'Billing questions',
        severity: 'high',
        status: 'pending',
        createdBy: 'Support Team',
        assignedTo: 'Billing Department',
        createdAt: '30 min ago',
        timeElapsed: '30 min',
        description: 'Customer has questions about recent charges on their bill.',
        customerSentiment: 'frustrated',
        attemptedResolutions: ['Reviewed billing statement', 'Explained charges']
      }
    ],
    totalFeedback: 15000,
    eventsPerMinute: 5,
    isStreaming: true
  };
}

export function updateStreamingData(prevData: MockData): MockData {
  // Update metrics with small random changes
  const updateMetric = (metric: { label: string; value: number; change: number }) => ({
    ...metric,
    value: Math.max(0, Math.min(100, metric.value + (Math.random() - 0.5) * 2)),
    change: parseFloat(((Math.random() - 0.5) * 5).toFixed(2))
  });

  // Add new sentiment data point and remove oldest
  const newSentimentPoint = {
    time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    happiness: getRandomNumber(75, 90),
    positive: getRandomNumber(60, 75),
    neutral: getRandomNumber(15, 30),
    negative: getRandomNumber(5, 15)
  };

  // Add new live feed item
  const types: Array<'positive' | 'neutral' | 'negative'> = ['positive', 'negative', 'neutral'];
  const newFeedType = getRandomElement(types);
  const newFeedItem = {
    id: `feed-${Date.now()}`,
    type: newFeedType,
    message: getRandomElement(feedbackMessages[newFeedType]),
    location: getRandomElement(locations),
    timestamp: 'Just now'
  };

  return {
    ...prevData,
    metrics: {
      happinessScore: updateMetric(prevData.metrics.happinessScore),
      positiveSentiment: updateMetric(prevData.metrics.positiveSentiment),
      neutralSentiment: updateMetric(prevData.metrics.neutralSentiment),
      negativeSentiment: updateMetric(prevData.metrics.negativeSentiment),
      responseRate: updateMetric(prevData.metrics.responseRate),
      issuesResolved: updateMetric(prevData.metrics.issuesResolved)
    },
    sentimentTrend: [...prevData.sentimentTrend.slice(1), newSentimentPoint],
    networkMetrics: {
      ...prevData.networkMetrics,
      avgSpeed: Math.max(150, Math.min(200, prevData.networkMetrics.avgSpeed + (Math.random() - 0.5) * 10)),
      uptime: Math.max(99, Math.min(100, prevData.networkMetrics.uptime + (Math.random() - 0.5) * 0.2)),
      callQuality: Math.max(90, Math.min(100, prevData.networkMetrics.callQuality + (Math.random() - 0.5) * 2))
    },
    liveFeed: [newFeedItem, ...prevData.liveFeed.slice(0, 9)],
    regions: prevData.regions.map(region => ({
      ...region,
      happinessScore: Math.max(0, Math.min(100, region.happinessScore + (Math.random() - 0.5) * 2)),
      change: parseFloat(((Math.random() - 0.5) * 5).toFixed(2)),
      totalFeedback: region.totalFeedback + getRandomNumber(0, 10)
    })),
    geoRegions: prevData.geoRegions.map(region => ({
      ...region,
      sentiment: Math.max(0, Math.min(100, region.sentiment + (Math.random() - 0.5) * 2)),
      trend: parseFloat(((Math.random() - 0.5) * 5).toFixed(2)),
      issues: region.issues + getRandomNumber(-5, 5),
      activeCustomers: region.activeCustomers + getRandomNumber(-100, 100)
    }))
  };
}