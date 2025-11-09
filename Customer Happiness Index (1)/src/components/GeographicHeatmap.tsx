import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { MapPin, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Badge } from './ui/badge';
import usMapImage from 'figma:asset/98155fbba09b4ff48aa0f79a6ec22b9b7502a32d.png';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner';

interface RegionData {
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
}

interface GeographicHeatmapProps {
  regions: RegionData[];
  onCreateAction?: (action: any) => void;
}

export function GeographicHeatmap({ regions, onCreateAction }: GeographicHeatmapProps) {
  const [selectedRegion, setSelectedRegion] = useState<RegionData | null>(null);
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);
  const [showActionPlanDialog, setShowActionPlanDialog] = useState(false);
  const [actionPlan, setActionPlan] = useState({
    title: '',
    description: '',
    priority: 'medium',
    assignee: '',
    dueDate: '',
    category: 'network-issue'
  });

  // Pre-populate form when dialog opens with selected region context
  useEffect(() => {
    if (showActionPlanDialog && selectedRegion) {
      const defaultDueDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
        .toISOString()
        .split('T')[0];
      
      const priority = selectedRegion.sentiment < 60 ? 'high' : selectedRegion.sentiment < 80 ? 'medium' : 'low';
      
      setActionPlan({
        title: `Improve Customer Satisfaction in ${selectedRegion.name}`,
        description: selectedRegion.topIssue 
          ? `Address ${selectedRegion.topIssue} affecting ${selectedRegion.activeCustomers.toLocaleString()} customers in ${selectedRegion.name}. Current sentiment score: ${selectedRegion.sentiment}`
          : `Improve customer experience in ${selectedRegion.name}. Current sentiment score: ${selectedRegion.sentiment} with ${selectedRegion.issues} active issues.`,
        priority,
        assignee: 'Regional Manager',
        dueDate: defaultDueDate,
        category: selectedRegion.topIssue?.toLowerCase().includes('network') ? 'network-issue' : 'customer-support'
      });
    }
  }, [showActionPlanDialog, selectedRegion]);

  const getSentimentColor = (sentiment: number) => {
    if (sentiment >= 80) return '#22c55e';
    if (sentiment >= 60) return '#eab308';
    return '#ef4444';
  };

  const getSentimentSize = (sentiment: number) => {
    if (sentiment >= 80) return 16;
    if (sentiment >= 60) return 20;
    return 24;
  };

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-pink-600" />
          Live Geographic Sentiment Map
        </CardTitle>
        <p className="text-gray-500 mt-1">Real-time sentiment across major US cities</p>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map Visualization */}
          <div className="lg:col-span-2 relative bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-8" style={{ minHeight: '500px' }}>
            <div className="relative w-full h-full">
              {/* US Map Background Image */}
              <img 
                src={usMapImage} 
                alt="US Map" 
                className="absolute inset-0 w-full h-full object-contain opacity-30"
              />
              
              {/* SVG Overlay for City Markers */}
              <svg viewBox="0 0 800 500" className="absolute inset-0 w-full h-full">
                {/* Region markers */}
                {regions.map((region) => {
                  const isHovered = hoveredRegion === region.id;
                  const isSelected = selectedRegion?.id === region.id;
                  const color = getSentimentColor(region.sentiment);
                  const size = getSentimentSize(region.sentiment);

                  return (
                    <g key={region.id}>
                      {/* Pulsing ring for issues */}
                      {region.issues > 5 && (
                        <motion.circle
                          cx={region.x}
                          cy={region.y}
                          r={size + 5}
                          fill="none"
                          stroke="#ef4444"
                          strokeWidth="2"
                          initial={{ opacity: 0.8, scale: 1 }}
                          animate={{ opacity: 0, scale: 1.5 }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      )}

                      {/* Main marker */}
                      <motion.circle
                        cx={region.x}
                        cy={region.y}
                        r={isHovered || isSelected ? size * 1.3 : size}
                        fill={color}
                        opacity={isHovered || isSelected ? 1 : 0.7}
                        style={{ cursor: 'pointer' }}
                        onMouseEnter={() => setHoveredRegion(region.id)}
                        onMouseLeave={() => setHoveredRegion(null)}
                        onClick={() => setSelectedRegion(region)}
                        whileHover={{ scale: 1.2 }}
                      />

                      {/* Label */}
                      <text
                        x={region.x}
                        y={region.y - size - 5}
                        textAnchor="middle"
                        className="text-xs fill-gray-700 font-medium pointer-events-none"
                      >
                        {region.state}
                      </text>

                      {/* Sentiment score */}
                      <text
                        x={region.x}
                        y={region.y + 4}
                        textAnchor="middle"
                        className="text-xs fill-white font-bold pointer-events-none"
                      >
                        {region.sentiment}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Legend */}
            <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-md p-3 space-y-2">
              <p className="text-xs text-gray-600 mb-2">Sentiment Score</p>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-green-500" />
                <span className="text-xs">80+ Excellent</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-yellow-500" />
                <span className="text-xs">60-79 Good</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full bg-red-500" />
                <span className="text-xs">{"<"}60 Needs Attention</span>
              </div>
            </div>
          </div>

          {/* Region Details Panel */}
          <div className="space-y-4">
            {selectedRegion ? (
              <motion.div
                key={selectedRegion.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-4"
              >
                <div className="p-4 bg-gradient-to-br from-pink-50 to-purple-50 rounded-lg border border-pink-200">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-gray-900">{selectedRegion.name}</h3>
                      <p className="text-gray-600">{selectedRegion.state}</p>
                    </div>
                    <Badge
                      className={`${
                        selectedRegion.sentiment >= 80
                          ? 'bg-green-500'
                          : selectedRegion.sentiment >= 60
                          ? 'bg-yellow-500'
                          : 'bg-red-500'
                      } text-white`}
                    >
                      {selectedRegion.sentiment}
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Trend</span>
                      <div className="flex items-center gap-1">
                        {selectedRegion.trend >= 0 ? (
                          <TrendingUp className="w-4 h-4 text-green-600" />
                        ) : (
                          <TrendingDown className="w-4 h-4 text-red-600" />
                        )}
                        <span
                          className={
                            selectedRegion.trend >= 0 ? 'text-green-600' : 'text-red-600'
                          }
                        >
                          {selectedRegion.trend > 0 ? '+' : ''}
                          {selectedRegion.trend.toFixed(2)}%
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Active Customers</span>
                      <span className="text-gray-900">
                        {selectedRegion.activeCustomers.toLocaleString()}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Active Issues</span>
                      <div className="flex items-center gap-1">
                        {selectedRegion.issues > 5 && (
                          <AlertTriangle className="w-4 h-4 text-red-600" />
                        )}
                        <span className={selectedRegion.issues > 5 ? 'text-red-600' : 'text-gray-900'}>
                          {selectedRegion.issues}
                        </span>
                      </div>
                    </div>

                    {selectedRegion.topIssue && (
                      <div className="pt-2 border-t border-pink-200">
                        <p className="text-gray-600 text-sm mb-1">Top Issue</p>
                        <p className="text-gray-900">{selectedRegion.topIssue}</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-blue-900 text-sm mb-2">Quick Actions</p>
                  <div className="space-y-2">
                    <button className="w-full text-left text-sm text-blue-700 hover:text-blue-900 transition-colors">
                      → View detailed analytics
                    </button>
                    <button className="w-full text-left text-sm text-blue-700 hover:text-blue-900 transition-colors">
                      → Contact regional team
                    </button>
                    <button className="w-full text-left text-sm text-blue-700 hover:text-blue-900 transition-colors" onClick={() => setShowActionPlanDialog(true)}>
                      → Create action item
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="h-full flex items-center justify-center p-8 text-center">
                <div>
                  <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600">Click on a city to view detailed insights</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>

      {/* Action Plan Dialog */}
      <Dialog open={showActionPlanDialog} onOpenChange={setShowActionPlanDialog}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Create Action Plan</DialogTitle>
            <DialogDescription>
              Create a new action plan to address the issue.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={actionPlan.title}
                onChange={(e) => setActionPlan({ ...actionPlan, title: e.target.value })}
                placeholder="Enter title"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={actionPlan.description}
                onChange={(e) => setActionPlan({ ...actionPlan, description: e.target.value })}
                placeholder="Enter description"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="priority">Priority</Label>
              <Select
                value={actionPlan.priority}
                onValueChange={(value) => setActionPlan({ ...actionPlan, priority: value })}
              >
                <SelectTrigger>
                  <SelectValue>{actionPlan.priority}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="assignee">Assignee</Label>
              <Input
                id="assignee"
                value={actionPlan.assignee}
                onChange={(e) => setActionPlan({ ...actionPlan, assignee: e.target.value })}
                placeholder="Enter assignee"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dueDate">Due Date</Label>
              <Input
                id="dueDate"
                type="date"
                value={actionPlan.dueDate}
                onChange={(e) => setActionPlan({ ...actionPlan, dueDate: e.target.value })}
                placeholder="Enter due date"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select
                value={actionPlan.category}
                onValueChange={(value) => setActionPlan({ ...actionPlan, category: value })}
              >
                <SelectTrigger>
                  <SelectValue>{actionPlan.category}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="network-issue">Network Issue</SelectItem>
                  <SelectItem value="service-outage">Service Outage</SelectItem>
                  <SelectItem value="customer-support">Customer Support</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <Button
              type="button"
              className="bg-gray-500 text-white hover:bg-gray-600"
              onClick={() => setShowActionPlanDialog(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              className="bg-blue-500 text-white hover:bg-blue-600 ml-2"
              onClick={() => {
                // Handle action plan creation
                if (onCreateAction) {
                  onCreateAction(actionPlan);
                }
                console.log('Action Plan:', actionPlan);
                setShowActionPlanDialog(false);
                toast.success('Action plan created successfully!');
              }}
            >
              Create
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </Card>
  );
}