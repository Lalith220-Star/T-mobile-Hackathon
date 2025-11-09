import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Users, Target, Clock, TrendingUp, Award, MessageSquare, Phone, Mail } from 'lucide-react';
import { motion } from 'motion/react';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  status: 'active' | 'break' | 'offline';
  ticketsResolved: number;
  avgResponseTime: string;
  customerSatisfaction: number;
  avatar: string;
}

interface EmployeeDashboardProps {
  currentEmployee: {
    name: string;
    role: string;
    team: string;
    shift: string;
  } | null;
  teamMembers: TeamMember[];
  teamMetrics: {
    totalTicketsToday: number;
    resolvedTickets: number;
    avgResolutionTime: string;
    teamSatisfaction: number;
    activeMembers: number;
  };
}

export function EmployeeDashboard({ currentEmployee, teamMembers, teamMetrics }: EmployeeDashboardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'break': return 'bg-yellow-500';
      case 'offline': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'Active';
      case 'break': return 'On Break';
      case 'offline': return 'Offline';
      default: return 'Unknown';
    }
  };

  return (
    <div className="space-y-6">
      {/* Employee Info Card */}
      {currentEmployee && (
        <Card className="bg-gradient-to-br from-pink-50 to-purple-50 border-pink-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-pink-600" />
              Welcome, {currentEmployee.name}!
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-pink-600 flex items-center justify-center">
                  <Award className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Role</p>
                  <p className="text-gray-900">{currentEmployee.role}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Team</p>
                  <p className="text-gray-900">{currentEmployee.team}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Shift</p>
                  <p className="text-gray-900">{currentEmployee.shift}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Status</p>
                  <Badge className="bg-green-600 text-white">Active</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {!currentEmployee && (
        <Card className="bg-gradient-to-br from-gray-50 to-gray-100 border-gray-200">
          <CardContent className="py-8">
            <div className="text-center">
              <Users className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600">Please sign in to view your team dashboard</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Team Performance Metrics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-pink-600" />
            Your Team's Performance Today
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center gap-2 mb-2">
                <MessageSquare className="w-5 h-5 text-blue-600" />
                <p className="text-gray-600 text-sm">Total Tickets</p>
              </div>
              <p className="text-blue-700">{teamMetrics.totalTicketsToday}</p>
            </div>
            
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-5 h-5 text-green-600" />
                <p className="text-gray-600 text-sm">Resolved</p>
              </div>
              <p className="text-green-700">
                {teamMetrics.resolvedTickets} ({((teamMetrics.resolvedTickets / teamMetrics.totalTicketsToday) * 100).toFixed(2)}%)
              </p>
            </div>
            
            <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-5 h-5 text-purple-600" />
                <p className="text-gray-600 text-sm">Avg Resolution</p>
              </div>
              <p className="text-purple-700">{teamMetrics.avgResolutionTime}</p>
            </div>
            
            <div className="p-4 bg-pink-50 rounded-lg border border-pink-200">
              <div className="flex items-center gap-2 mb-2">
                <Award className="w-5 h-5 text-pink-600" />
                <p className="text-gray-600 text-sm">Team CSAT</p>
              </div>
              <p className="text-pink-700">{teamMetrics.teamSatisfaction.toFixed(2)}%</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Team Members */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-pink-600" />
              Team Members ({teamMetrics.activeMembers} Active)
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center">
                        <span className="text-white">{member.name.charAt(0)}</span>
                      </div>
                      <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${getStatusColor(member.status)}`} />
                    </div>
                    <div>
                      <p className="text-gray-900">{member.name}</p>
                      <p className="text-gray-500 text-sm">{member.role}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {getStatusText(member.status)}
                  </Badge>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Tickets Resolved</span>
                    <span className="text-gray-900">{member.ticketsResolved}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Avg Response</span>
                    <span className="text-gray-900">{member.avgResponseTime}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">CSAT</span>
                    <span className="text-green-600">{member.customerSatisfaction.toFixed(2)}%</span>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-gray-200 flex gap-2">
                  <button className="flex-1 px-2 py-1 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition-colors text-xs flex items-center justify-center gap-1">
                    <MessageSquare className="w-3 h-3" />
                    Chat
                  </button>
                  <button className="flex-1 px-2 py-1 bg-green-50 text-green-600 rounded hover:bg-green-100 transition-colors text-xs flex items-center justify-center gap-1">
                    <Phone className="w-3 h-3" />
                    Call
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}