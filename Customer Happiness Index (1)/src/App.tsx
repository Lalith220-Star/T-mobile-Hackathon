import { useState, useEffect } from 'react';
import { HappinessHeader } from './components/HappinessHeader';
import { MetricsOverview } from './components/MetricsOverview';
import { SentimentChart } from './components/SentimentChart';
import { NetworkPerformance } from './components/NetworkPerformance';
import { LiveFeed } from './components/LiveFeed';
import { IssueAlerts } from './components/IssueAlerts';
import { RegionalBreakdown } from './components/RegionalBreakdown';
import { AIInsights } from './components/AIInsights';
import { EmotionAnalysis } from './components/EmotionAnalysis';
import { TrendingTopics } from './components/TrendingTopics';
import { CustomerJourney } from './components/CustomerJourney';
import { CompetitiveBenchmark } from './components/CompetitiveBenchmark';
import { ActionCenter } from './components/ActionCenter';
import { FeedbackForm } from './components/FeedbackForm';
import { GeographicHeatmap } from './components/GeographicHeatmap';
import { AIChatAssistant } from './components/AIChatAssistant';
import { PredictiveAlerts } from './components/PredictiveAlerts';
import { CustomerDeepDive } from './components/CustomerDeepDive';
import { SMSIntegration } from './components/SMSIntegration';
import { VoiceOfCustomer } from './components/VoiceOfCustomer';
import { EmployeeDashboard } from './components/EmployeeDashboard';
import { EmployeeResources } from './components/EmployeeResources';
import { AuthDialog } from './components/AuthDialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Toaster } from './components/ui/sonner';
import { Button } from './components/ui/button';
import { Database, RefreshCw, LogOut, User } from 'lucide-react';
import { generateMockData, updateStreamingData } from './utils/mockData';
import { getDashboardData, getSentimentTrend } from './utils/api';
import { getCustomerById } from './utils/mockCustomerData';
import type { CustomerProfile } from './utils/mockCustomerData';
import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from './utils/supabase/info';
import { toast } from 'sonner';

const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey
);

interface EmployeeData {
  name: string;
  email: string;
  role: string;
  team: string;
  shift: string;
}

export default function App() {
  const [data, setData] = useState(generateMockData());
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [useRealData, setUseRealData] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerProfile | null>(null);
  const [showCustomerModal, setShowCustomerModal] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [showAuthDialog, setShowAuthDialog] = useState(false);
  const [currentEmployee, setCurrentEmployee] = useState<EmployeeData | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  const teamMembers = [
    {
      id: 'emp-001',
      name: 'Michael Chen',
      role: 'Senior Support Agent',
      status: 'active' as const,
      ticketsResolved: 23,
      avgResponseTime: '2.3 min',
      customerSatisfaction: 94.50,
      avatar: 'MC'
    },
    {
      id: 'emp-002',
      name: 'Jessica Martinez',
      role: 'Support Specialist',
      status: 'active' as const,
      ticketsResolved: 18,
      avgResponseTime: '3.1 min',
      customerSatisfaction: 92.30,
      avatar: 'JM'
    },
    {
      id: 'emp-003',
      name: 'David Kim',
      role: 'Technical Support',
      status: 'break' as const,
      ticketsResolved: 15,
      avgResponseTime: '4.2 min',
      customerSatisfaction: 89.70,
      avatar: 'DK'
    },
    {
      id: 'emp-004',
      name: 'Emily Rodriguez',
      role: 'Support Specialist',
      status: 'active' as const,
      ticketsResolved: 21,
      avgResponseTime: '2.8 min',
      customerSatisfaction: 96.20,
      avatar: 'ER'
    },
    {
      id: 'emp-005',
      name: 'James Wilson',
      role: 'Team Lead',
      status: 'active' as const,
      ticketsResolved: 12,
      avgResponseTime: '3.5 min',
      customerSatisfaction: 91.80,
      avatar: 'JW'
    },
    {
      id: 'emp-006',
      name: 'Amanda Lee',
      role: 'Support Specialist',
      status: 'offline' as const,
      ticketsResolved: 8,
      avgResponseTime: '3.9 min',
      customerSatisfaction: 88.40,
      avatar: 'AL'
    }
  ];

  const teamMetrics = {
    totalTicketsToday: 142,
    resolvedTickets: 97,
    avgResolutionTime: '3.2 min',
    teamSatisfaction: 92.15,
    activeMembers: 4
  };

  const topIssues = [
    'Billing Disputes',
    'Network Coverage',
    'Plan Changes',
    'Device Issues'
  ];

  const handleViewCustomer = (customerId: string) => {
    const customer = getCustomerById(customerId);
    setSelectedCustomer(customer);
    setShowCustomerModal(true);
  };

  const handleCreateAction = (actionData: any) => {
    // Create new action with proper structure
    const newAction = {
      id: `action-${Date.now()}`,
      title: actionData.title || 'New Action Plan',
      priority: actionData.priority as 'high' | 'medium' | 'low',
      status: 'pending' as const,
      assignedTo: actionData.assignee || 'Unassigned',
      dueDate: actionData.dueDate || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
      impact: actionData.description || 'Improve customer satisfaction',
      progress: 0
    };

    // Add to actions list
    setData(prevData => ({
      ...prevData,
      actions: [newAction, ...prevData.actions]
    }));

    // Navigate to actions tab
    setActiveTab('actions');
  };

  // Function to fetch real data from backend
  const fetchRealData = async () => {
    setIsLoading(true);
    try {
      const [dashboardData, trendData] = await Promise.all([
        getDashboardData(24),
        getSentimentTrend(24)
      ]);

      // Merge real data with mock data structure
      setData(prevData => ({
        ...prevData,
        metrics: dashboardData.metrics,
        liveFeed: dashboardData.liveFeed || prevData.liveFeed,
        emotions: dashboardData.emotions || prevData.emotions,
        trendingTopics: dashboardData.trendingTopics || prevData.trendingTopics,
        sentimentTrend: trendData.trend || prevData.sentimentTrend,
        networkMetrics: {
          ...prevData.networkMetrics,
          avgSpeed: dashboardData.networkMetrics.avgSpeed || prevData.networkMetrics.avgSpeed,
          uptime: dashboardData.networkMetrics.uptime || prevData.networkMetrics.uptime,
          callQuality: dashboardData.networkMetrics.callQuality || prevData.networkMetrics.callQuality
        }
      }));

      setLastUpdate(new Date());
    } catch (error) {
      console.error('Error fetching real data:', error);
      // Fallback to mock data on error
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (useRealData) {
      // Fetch real data immediately
      fetchRealData();
      
      // Set up interval for real-time updates
      const interval = setInterval(fetchRealData, 5000); // Update every 5 seconds
      return () => clearInterval(interval);
    } else {
      // Use mock data with simulated streaming
      const interval = setInterval(() => {
        setData(prevData => updateStreamingData(prevData));
        setLastUpdate(new Date());
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [useRealData]);

  const toggleDataSource = () => {
    setUseRealData(!useRealData);
  };

  // Check for existing session on load
  useEffect(() => {
    const checkSession = async () => {
      const { data: { session }, error } = await supabase.auth.getSession();
      if (session && session.access_token) {
        setAccessToken(session.access_token);
        const user = session.user;
        if (user) {
          setCurrentEmployee({
            name: user.user_metadata?.name || user.email || 'Employee',
            email: user.email || '',
            role: user.user_metadata?.role || 'Customer Support Specialist',
            team: user.user_metadata?.team || 'Customer Care Team',
            shift: user.user_metadata?.shift || '9:00 AM - 5:00 PM EST'
          });
        }
      }
    };
    checkSession();
  }, []);

  const handleSignIn = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      toast.error(error.message);
      throw error;
    } else {
      setAccessToken(data.session?.access_token || null);
      const user = data.user;
      if (user) {
        setCurrentEmployee({
          name: user.user_metadata?.name || user.email || 'Employee',
          email: user.email || '',
          role: user.user_metadata?.role || 'Customer Support Specialist',
          team: user.user_metadata?.team || 'Customer Care Team',
          shift: user.user_metadata?.shift || '9:00 AM - 5:00 PM EST'
        });
        toast.success(`Welcome back, ${user.user_metadata?.name || 'Employee'}!`);
      }
    }
  };

  const handleSignUp = async (email: string, password: string, name: string, role: string, team: string) => {
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-fa121015/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify({ email, password, name, role, team })
      });

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.error || 'Failed to create account');
        throw new Error(result.error);
      }

      toast.success('Account created successfully! Please sign in.');
      
      // Auto sign in after successful sign up
      await handleSignIn(email, password);
    } catch (error: any) {
      console.error('Sign up error:', error);
      throw error;
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setAccessToken(null);
    setCurrentEmployee(null);
    toast.success('Signed out successfully');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <HappinessHeader lastUpdate={lastUpdate} currentEmployee={currentEmployee} onSignOut={handleSignOut} onSignIn={() => setShowAuthDialog(true)} />
      
      {/* Data Source Toggle - Simplified */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant={useRealData ? "default" : "outline"}
                onClick={toggleDataSource}
                size="sm"
              >
                <Database className="w-4 h-4 mr-2" />
                {useRealData ? 'Live Data' : 'Demo Mode'}
              </Button>
              {useRealData && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={fetchRealData}
                  disabled={isLoading}
                >
                  <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                </Button>
              )}
            </div>
            {useRealData && data.totalFeedback > 0 && (
              <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-700 rounded-full">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span>{data.totalFeedback} responses</span>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <main className="container mx-auto px-6 py-8">
        {/* Metrics Overview */}
        <div className="mb-8">
          <MetricsOverview metrics={data.metrics} />
        </div>
        
        {/* Tabbed Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="mb-6 bg-white p-1 shadow-sm">
            <TabsTrigger value="my-team">My Team</TabsTrigger>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="predictive">Predictive AI</TabsTrigger>
            <TabsTrigger value="insights">Insights</TabsTrigger>
            <TabsTrigger value="journey">Journey</TabsTrigger>
            <TabsTrigger value="voc">Voice of Customer</TabsTrigger>
            <TabsTrigger value="actions">Actions</TabsTrigger>
            <TabsTrigger value="resources">Training</TabsTrigger>
            <TabsTrigger value="submit">Log Feedback</TabsTrigger>
          </TabsList>

          <TabsContent value="my-team" className="space-y-6">
            <EmployeeDashboard 
              currentEmployee={currentEmployee}
              teamMembers={teamMembers}
              teamMetrics={teamMetrics}
            />
          </TabsContent>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              {/* Main Charts */}
              <div className="xl:col-span-2 space-y-6">
                <SentimentChart data={data.sentimentTrend} />
                <GeographicHeatmap regions={data.geoRegions} onCreateAction={handleCreateAction} />
              </div>
              
              {/* Sidebar */}
              <div className="space-y-6">
                <IssueAlerts alerts={data.alerts} />
                <LiveFeed feedItems={data.liveFeed} />
              </div>
            </div>
            
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <NetworkPerformance data={data.networkMetrics} />
              <SMSIntegration onViewCustomer={handleViewCustomer} />
            </div>
            
            <RegionalBreakdown regions={data.regions} />
          </TabsContent>

          <TabsContent value="predictive" className="space-y-6">
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2">
                <PredictiveAlerts alerts={data.predictiveAlerts} />
              </div>
              <AIChatAssistant data={data} />
            </div>
          </TabsContent>

          <TabsContent value="insights" className="space-y-6">
            <AIInsights insights={data.aiInsights} />
            
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <TrendingTopics topics={data.trendingTopics} />
              <EmotionAnalysis 
                emotions={data.emotions}
                dominantEmotion={data.dominantEmotion}
                emotionalVolatility={data.emotionalVolatility}
              />
            </div>
            
            <CompetitiveBenchmark 
              data={data.benchmarkData}
              ranking={data.industryRanking}
              totalCompetitors={data.totalCompetitors}
            />
          </TabsContent>

          <TabsContent value="journey" className="space-y-6">
            <CustomerJourney stages={data.journeyStages} />
            
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <TrendingTopics topics={data.trendingTopics} />
              <EmotionAnalysis 
                emotions={data.emotions}
                dominantEmotion={data.dominantEmotion}
                emotionalVolatility={data.emotionalVolatility}
              />
            </div>
          </TabsContent>

          <TabsContent value="voc" className="space-y-6">
            <VoiceOfCustomer />
          </TabsContent>

          <TabsContent value="actions" className="space-y-6">
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2">
                <ActionCenter actions={data.actions} />
              </div>
              <AIInsights insights={data.aiInsights} />
            </div>
          </TabsContent>

          <TabsContent value="resources" className="space-y-6">
            <EmployeeResources topIssues={topIssues} />
          </TabsContent>

          <TabsContent value="submit" className="space-y-6">
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <FeedbackForm />
              <LiveFeed feedItems={data.liveFeed} />
            </div>
            
            <SMSIntegration onViewCustomer={handleViewCustomer} />
          </TabsContent>
        </Tabs>
      </main>
      
      <CustomerDeepDive 
        customer={selectedCustomer}
        isOpen={showCustomerModal}
        onClose={() => setShowCustomerModal(false)}
      />
      
      <Toaster />
      
      <AuthDialog 
        isOpen={showAuthDialog}
        onClose={() => setShowAuthDialog(false)}
        onSignIn={handleSignIn}
        onSignUp={handleSignUp}
      />
    </div>
  );
}