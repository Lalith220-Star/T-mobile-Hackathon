import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { BookOpen, Video, FileText, HelpCircle, AlertCircle, CheckCircle, ExternalLink, Download, Users } from 'lucide-react';
import { motion } from 'motion/react';

interface TrainingResource {
  id: string;
  title: string;
  type: 'guide' | 'video' | 'article' | 'faq';
  category: string;
  duration?: string;
  priority: 'high' | 'medium' | 'low';
  recommended: boolean;
}

interface EmployeeResourcesProps {
  topIssues: string[];
}

export function EmployeeResources({ topIssues }: EmployeeResourcesProps) {
  const resources: TrainingResource[] = [
    {
      id: 'res-001',
      title: 'Handling Billing Disputes - Best Practices',
      type: 'guide',
      category: 'Billing',
      duration: '5 min read',
      priority: 'high',
      recommended: true
    },
    {
      id: 'res-002',
      title: 'Network Coverage Troubleshooting Video',
      type: 'video',
      category: 'Network',
      duration: '8 min',
      priority: 'high',
      recommended: true
    },
    {
      id: 'res-003',
      title: 'De-escalation Techniques for Angry Customers',
      type: 'guide',
      category: 'Customer Service',
      duration: '10 min read',
      priority: 'medium',
      recommended: true
    },
    {
      id: 'res-004',
      title: 'T-Mobile Plan Comparison Guide 2025',
      type: 'article',
      category: 'Plans & Pricing',
      duration: '6 min read',
      priority: 'medium',
      recommended: false
    },
    {
      id: 'res-005',
      title: '5G Coverage FAQ - Common Questions',
      type: 'faq',
      category: 'Network',
      duration: '3 min read',
      priority: 'high',
      recommended: true
    },
    {
      id: 'res-006',
      title: 'Device Setup & Configuration Training',
      type: 'video',
      category: 'Technical',
      duration: '12 min',
      priority: 'low',
      recommended: false
    },
    {
      id: 'res-007',
      title: 'Understanding Customer Sentiment Scores',
      type: 'article',
      category: 'Analytics',
      duration: '4 min read',
      priority: 'medium',
      recommended: false
    },
    {
      id: 'res-008',
      title: 'Quick Reference: Promo Codes & Discounts',
      type: 'guide',
      category: 'Promotions',
      duration: '2 min read',
      priority: 'medium',
      recommended: false
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'guide': return <FileText className="w-4 h-4" />;
      case 'video': return <Video className="w-4 h-4" />;
      case 'article': return <BookOpen className="w-4 h-4" />;
      case 'faq': return <HelpCircle className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const recommendedResources = resources.filter(r => r.recommended);
  const allResources = resources;

  return (
    <div className="space-y-6">
      {/* Recommended Training */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-pink-600" />
            Recommended Training - Based on Current Issues
          </CardTitle>
          <p className="text-gray-500 text-sm mt-1">
            These resources will help you handle today's top customer issues
          </p>
        </CardHeader>
        <CardContent>
          <div className="mb-4 p-3 bg-pink-50 rounded-lg border border-pink-200">
            <p className="text-pink-900 text-sm mb-2">🔥 Top Issues Right Now:</p>
            <div className="flex flex-wrap gap-2">
              {topIssues.map((issue, idx) => (
                <Badge key={idx} className="bg-pink-600 text-white">
                  {issue}
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {recommendedResources.map((resource, index) => (
              <motion.div
                key={resource.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="p-4 bg-gradient-to-r from-pink-50 to-purple-50 rounded-lg border border-pink-200 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <div className={`p-2 rounded ${getPriorityColor(resource.priority)}`}>
                      {getTypeIcon(resource.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-gray-900">{resource.title}</p>
                        <Badge variant="outline" className="text-xs bg-pink-100 text-pink-700 border-pink-200">
                          Recommended
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-gray-600">
                        <span>{resource.category}</span>
                        <span>•</span>
                        <span>{resource.duration}</span>
                        <span>•</span>
                        <span className="capitalize">{resource.type}</span>
                      </div>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="ml-4">
                    <ExternalLink className="w-3 h-3 mr-1" />
                    Open
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* All Resources */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-pink-600" />
            All Training Resources
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {allResources.map((resource, index) => (
              <motion.div
                key={resource.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03 }}
                className="p-3 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-sm transition-shadow"
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded ${getPriorityColor(resource.priority)}`}>
                    {getTypeIcon(resource.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-900 text-sm mb-1 truncate">{resource.title}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <span>{resource.category}</span>
                      <span>•</span>
                      <span>{resource.duration}</span>
                    </div>
                  </div>
                  <Button size="sm" variant="ghost" className="flex-shrink-0">
                    <Download className="w-3 h-3" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Links */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-pink-600" />
            Quick Links & Resources
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Button variant="outline" className="h-auto flex-col gap-2 py-4">
              <HelpCircle className="w-5 h-5 text-pink-600" />
              <span className="text-sm">Help Desk</span>
            </Button>
            <Button variant="outline" className="h-auto flex-col gap-2 py-4">
              <FileText className="w-5 h-5 text-blue-600" />
              <span className="text-sm">Knowledge Base</span>
            </Button>
            <Button variant="outline" className="h-auto flex-col gap-2 py-4">
              <Users className="w-5 h-5 text-green-600" />
              <span className="text-sm">Team Directory</span>
            </Button>
            <Button variant="outline" className="h-auto flex-col gap-2 py-4">
              <AlertCircle className="w-5 h-5 text-red-600" />
              <span className="text-sm">Escalation</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}