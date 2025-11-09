import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { User, Phone, Mail, MapPin, Calendar, TrendingDown, TrendingUp, AlertTriangle } from 'lucide-react';

interface CustomerProfile {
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

interface CustomerDeepDiveProps {
  customer: CustomerProfile | null;
  isOpen: boolean;
  onClose: () => void;
}

export function CustomerDeepDive({ customer, isOpen, onClose }: CustomerDeepDiveProps) {
  if (!customer) return null;

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'bg-green-500 text-white';
      case 'neutral': return 'bg-gray-500 text-white';
      case 'negative': return 'bg-red-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getChurnRiskColor = (risk: number) => {
    if (risk >= 70) return 'text-red-600';
    if (risk >= 40) return 'text-yellow-600';
    return 'text-green-600';
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <User className="w-5 h-5 text-pink-600" />
            Customer Profile: {customer.name}
          </DialogTitle>
          <DialogDescription>
            Detailed insights and actions for {customer.name}.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Header Info */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-gray-700">
                <Mail className="w-4 h-4" />
                <span className="text-sm">{customer.email}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <Phone className="w-4 h-4" />
                <span className="text-sm">{customer.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">{customer.location}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <Calendar className="w-4 h-4" />
                <span className="text-sm">Customer for {customer.accountAge}</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="p-3 bg-purple-50 rounded-lg">
                <p className="text-sm text-purple-600 mb-1">Lifetime Value</p>
                <p className="text-purple-900">${customer.lifetimeValue.toLocaleString()}</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Current Plan</p>
                <p className="text-gray-900">{customer.plan}</p>
              </div>
            </div>
          </div>

          {/* Risk Assessment */}
          <div className={`p-4 rounded-lg border-2 ${
            customer.churnRisk >= 70 ? 'bg-red-50 border-red-200' :
            customer.churnRisk >= 40 ? 'bg-yellow-50 border-yellow-200' :
            'bg-green-50 border-green-200'
          }`}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className={`w-5 h-5 ${getChurnRiskColor(customer.churnRisk)}`} />
                <p className={getChurnRiskColor(customer.churnRisk)}>
                  Churn Risk: {customer.churnRisk}%
                </p>
              </div>
              <Badge className={getSentimentColor(customer.currentSentiment)}>
                {customer.currentSentiment.toUpperCase()}
              </Badge>
            </div>
            {customer.churnRisk >= 70 && (
              <p className="text-sm text-red-700">
                ⚠️ High risk customer - immediate retention action recommended
              </p>
            )}
          </div>

          {/* Sentiment Timeline */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <h3 className="text-gray-900 mb-4">Sentiment Timeline (Last 30 Days)</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={customer.sentimentHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" stroke="#9ca3af" tick={{ fontSize: 12 }} />
                <YAxis stroke="#9ca3af" tick={{ fontSize: 12 }} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px'
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#ec4899"
                  strokeWidth={2}
                  dot={{ fill: '#ec4899', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="flex items-center justify-between mt-2 text-sm text-gray-600">
              <span>Trend: {customer.sentimentHistory[customer.sentimentHistory.length - 1].score > customer.sentimentHistory[0].score ? (
                <span className="text-green-600 inline-flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" /> Improving
                </span>
              ) : (
                <span className="text-red-600 inline-flex items-center gap-1">
                  <TrendingDown className="w-4 h-4" /> Declining
                </span>
              )}</span>
            </div>
          </div>

          {/* Interaction Stats */}
          <div className="grid grid-cols-4 gap-4">
            <div className="p-3 bg-blue-50 rounded-lg text-center">
              <p className="text-blue-900">{customer.interactions.total}</p>
              <p className="text-blue-700 text-sm">Total Interactions</p>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg text-center">
              <p className="text-purple-900">{customer.interactions.support}</p>
              <p className="text-purple-700 text-sm">Support Tickets</p>
            </div>
            <div className="p-3 bg-orange-50 rounded-lg text-center">
              <p className="text-orange-900">{customer.interactions.billing}</p>
              <p className="text-orange-700 text-sm">Billing Issues</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg text-center">
              <p className="text-green-900">{customer.interactions.network}</p>
              <p className="text-green-700 text-sm">Network Reports</p>
            </div>
          </div>

          {/* Recent Feedback */}
          <div>
            <h3 className="text-gray-900 mb-3">Recent Feedback</h3>
            <div className="space-y-3">
              {customer.recentFeedback.map((feedback) => (
                <div key={feedback.id} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={getSentimentColor(feedback.sentiment)}>
                      {feedback.sentiment}
                    </Badge>
                    <span className="text-xs text-gray-500">{feedback.date}</span>
                  </div>
                  <p className="text-sm text-gray-800 mb-1">{feedback.message}</p>
                  <p className="text-xs text-gray-600">Category: {feedback.category}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Journey Stage */}
          <div className="p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg border border-pink-200">
            <h3 className="text-gray-900 mb-2">Customer Journey</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Current Stage</p>
                <p className="text-gray-900">{customer.journey.stage}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Days Active</p>
                <p className="text-gray-900">{customer.journey.daysSinceActivation}</p>
              </div>
            </div>
            {customer.journey.upgradeOpportunity && (
              <div className="mt-3 p-2 bg-green-50 rounded border border-green-200">
                <p className="text-sm text-green-900">
                  ✨ Upgrade opportunity detected - customer may benefit from premium plan
                </p>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1">
              Send Personalized Message
            </Button>
            <Button variant="outline" className="flex-1">
              Create Retention Campaign
            </Button>
            <Button className="flex-1 bg-pink-600 hover:bg-pink-700">
              Escalate to Account Manager
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}