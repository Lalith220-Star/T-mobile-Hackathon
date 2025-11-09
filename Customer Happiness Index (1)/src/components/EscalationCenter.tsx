import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { AlertTriangle, Clock, User, ArrowUp, CheckCircle, XCircle, Phone, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

interface EscalationCase {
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
}

interface EscalationCenterProps {
  cases: EscalationCase[];
  onEscalate: (caseId: string) => void;
  onResolve: (caseId: string) => void;
}

export function EscalationCenter({ cases, onEscalate, onResolve }: EscalationCenterProps) {
  const [selectedCase, setSelectedCase] = useState<string | null>(null);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-700 border-red-300';
      case 'high': return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-gray-100 text-gray-700';
      case 'in-progress': return 'bg-blue-100 text-blue-700';
      case 'resolved': return 'bg-green-100 text-green-700';
      case 'escalated': return 'bg-purple-100 text-purple-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'angry': return 'text-red-600';
      case 'frustrated': return 'text-orange-600';
      case 'concerned': return 'text-yellow-600';
      default: return 'text-gray-600';
    }
  };

  const getSentimentEmoji = (sentiment: string) => {
    switch (sentiment) {
      case 'angry': return '😡';
      case 'frustrated': return '😤';
      case 'concerned': return '😟';
      default: return '😐';
    }
  };

  const criticalCases = cases.filter(c => c.severity === 'critical' && c.status !== 'resolved');
  const activeCases = cases.filter(c => c.status === 'in-progress');
  const pendingCases = cases.filter(c => c.status === 'pending');

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-red-200 bg-red-50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-600 text-sm">Critical Cases</p>
                <p className="text-red-900 mt-1">{criticalCases.length}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-600 text-sm">Active Cases</p>
                <p className="text-blue-900 mt-1">{activeCases.length}</p>
              </div>
              <Clock className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-yellow-200 bg-yellow-50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-600 text-sm">Pending</p>
                <p className="text-yellow-900 mt-1">{pendingCases.length}</p>
              </div>
              <User className="w-8 h-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-green-200 bg-green-50">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-600 text-sm">Avg Resolution</p>
                <p className="text-green-900 mt-1">23 min</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Escalations */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-pink-600" />
              Active Escalations - Immediate Action Required
            </CardTitle>
            <Button size="sm" className="bg-pink-600 text-white">
              <ArrowUp className="w-4 h-4 mr-2" />
              Create Escalation
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {cases.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <CheckCircle className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p>No active escalations</p>
              <p className="text-sm mt-1">Great work! All issues are under control.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {cases.map((escalation, index) => (
                <motion.div
                  key={escalation.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    selectedCase === escalation.id
                      ? 'border-pink-500 bg-pink-50'
                      : 'border-gray-200 bg-white hover:border-pink-300'
                  }`}
                  onClick={() => setSelectedCase(escalation.id)}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3">
                      <div className={`px-3 py-1 rounded-full border ${getSeverityColor(escalation.severity)}`}>
                        <p className="text-xs uppercase">{escalation.severity}</p>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-gray-900">{escalation.customerName}</p>
                          <span className={getSentimentColor(escalation.customerSentiment)}>
                            {getSentimentEmoji(escalation.customerSentiment)}
                          </span>
                          <Badge variant="outline" className="text-xs">
                            ID: {escalation.customerId}
                          </Badge>
                        </div>
                        <p className="text-gray-700">{escalation.issue}</p>
                      </div>
                    </div>
                    <Badge className={getStatusColor(escalation.status)}>
                      {escalation.status.replace('-', ' ')}
                    </Badge>
                  </div>

                  {/* Description */}
                  <div className="pl-24 mb-3">
                    <p className="text-gray-600 text-sm">{escalation.description}</p>
                  </div>

                  {/* Metadata */}
                  <div className="pl-24 mb-3 flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      <span>Created by: {escalation.createdBy}</span>
                    </div>
                    {escalation.assignedTo && (
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4 text-pink-600" />
                        <span className="text-pink-700">Assigned to: {escalation.assignedTo}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-orange-600" />
                      <span className="text-orange-700">{escalation.timeElapsed}</span>
                    </div>
                  </div>

                  {/* Attempted Resolutions */}
                  {escalation.attemptedResolutions.length > 0 && (
                    <div className="pl-24 mb-3">
                      <p className="text-gray-700 text-sm mb-2">Attempted Resolutions:</p>
                      <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                        {escalation.attemptedResolutions.map((resolution, idx) => (
                          <li key={idx}>{resolution}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="pl-24 flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1"
                      onClick={(e) => {
                        e.stopPropagation();
                        console.log('Contact customer');
                      }}
                    >
                      <Phone className="w-3 h-3 mr-1" />
                      Call Customer
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1"
                      onClick={(e) => {
                        e.stopPropagation();
                        console.log('Send SMS');
                      }}
                    >
                      <MessageSquare className="w-3 h-3 mr-1" />
                      Send SMS
                    </Button>
                    {escalation.status !== 'escalated' && (
                      <Button
                        size="sm"
                        className="flex-1 bg-orange-600 text-white"
                        onClick={(e) => {
                          e.stopPropagation();
                          onEscalate(escalation.id);
                        }}
                      >
                        <ArrowUp className="w-3 h-3 mr-1" />
                        Escalate Higher
                      </Button>
                    )}
                    {escalation.status !== 'resolved' && (
                      <Button
                        size="sm"
                        className="flex-1 bg-green-600 text-white"
                        onClick={(e) => {
                          e.stopPropagation();
                          onResolve(escalation.id);
                        }}
                      >
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Mark Resolved
                      </Button>
                    )}
                  </div>

                  {/* Time-based Warning */}
                  {escalation.severity === 'critical' && escalation.timeElapsed.includes('hour') && (
                    <div className="mt-3 p-2 bg-red-50 border border-red-200 rounded flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-red-600" />
                      <p className="text-red-700 text-sm">
                        ⚠️ Critical case approaching SLA breach - immediate action required!
                      </p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
