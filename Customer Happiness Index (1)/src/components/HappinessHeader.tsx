import { Heart, RefreshCw, Users, Award, LogOut, User } from 'lucide-react';
import { motion } from 'motion/react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

interface EmployeeData {
  name: string;
  email: string;
  role: string;
  team: string;
  shift: string;
}

interface HappinessHeaderProps {
  lastUpdate: Date;
  currentEmployee?: EmployeeData | null;
  onSignOut: () => void;
  onSignIn: () => void;
}

export function HappinessHeader({ lastUpdate, currentEmployee, onSignOut, onSignIn }: HappinessHeaderProps) {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    });
  };

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center shadow-lg"
            >
              <Heart className="w-6 h-6 text-white fill-white" />
            </motion.div>
            <div>
              <h1 className="text-gray-900">T-Mobile Employee Command Center</h1>
              <p className="text-gray-500">Your dashboard for customer insights & team performance</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg">
              <RefreshCw className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-gray-600">{formatTime(lastUpdate)}</span>
            </div>
            
            {currentEmployee ? (
              <div className="flex items-center gap-3">
                <div className="hidden lg:flex flex-col items-end">
                  <span className="text-gray-900">{currentEmployee.name}</span>
                  <span className="text-gray-500">{currentEmployee.role}</span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onSignOut}
                  className="border-[#E20074] text-[#E20074] hover:bg-[#E20074] hover:text-white"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </Button>
              </div>
            ) : (
              <Button
                variant="outline"
                size="sm"
                onClick={onSignIn}
                className="border-[#E20074] text-[#E20074] hover:bg-[#E20074] hover:text-white"
              >
                <User className="w-4 h-4 mr-2" />
                Sign In
              </Button>
            )}
          </div>
        </div>
        
        {currentEmployee && (
          <div className="mt-4 flex items-center gap-2">
            <Badge className="bg-blue-100 text-blue-800">
              <Users className="w-3.5 h-3.5 mr-1" />
              {currentEmployee.team}
            </Badge>
            <Badge className="bg-purple-100 text-purple-800">
              <Award className="w-3.5 h-3.5 mr-1" />
              {currentEmployee.shift}
            </Badge>
          </div>
        )}
      </div>
    </header>
  );
}