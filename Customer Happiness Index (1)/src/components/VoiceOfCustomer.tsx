import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { MessageSquare, ThumbsUp, ThumbsDown, TrendingUp, TrendingDown, Filter, Search, Quote, Star, BarChart3 } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Progress } from './ui/progress';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface CustomerVerbatim {
  id: string;
  customer: string;
  comment: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  category: string;
  rating: number;
  timestamp: string;
  keywords: string[];
  emotion: string;
}

interface ThemeData {
  theme: string;
  mentions: number;
  sentiment: number;
  trend: number;
  topKeywords: string[];
  color: string;
}

export function VoiceOfCustomer() {
  const [filterSentiment, setFilterSentiment] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const themes: ThemeData[] = [
    {
      theme: 'Network Quality',
      mentions: 1247,
      sentiment: 72.50,
      trend: 5.20,
      topKeywords: ['5G speed', 'coverage', 'signal strength'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      theme: 'Customer Service',
      mentions: 2156,
      sentiment: 85.30,
      trend: 8.40,
      topKeywords: ['helpful', 'quick response', 'friendly'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      theme: 'Billing & Pricing',
      mentions: 1834,
      sentiment: 58.20,
      trend: -3.10,
      topKeywords: ['bill accuracy', 'pricing', 'charges'],
      color: 'from-orange-500 to-red-500'
    },
    {
      theme: 'App Experience',
      mentions: 892,
      sentiment: 78.60,
      trend: 12.30,
      topKeywords: ['easy to use', 'features', 'navigation'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      theme: 'Store Experience',
      mentions: 1123,
      sentiment: 81.40,
      trend: 4.70,
      topKeywords: ['staff knowledge', 'wait time', 'location'],
      color: 'from-indigo-500 to-blue-500'
    },
    {
      theme: 'Device Quality',
      mentions: 765,
      sentiment: 88.90,
      trend: 6.50,
      topKeywords: ['phone quality', 'durability', 'features'],
      color: 'from-pink-500 to-rose-500'
    }
  ];

  const verbatims: CustomerVerbatim[] = [
    {
      id: '1',
      customer: 'Sarah M.',
      comment: 'The customer service team went above and beyond to help me switch my plan. They were patient, knowledgeable, and made the whole process seamless. Best experience I\'ve had with any carrier!',
      sentiment: 'positive',
      category: 'Customer Service',
      rating: 5,
      timestamp: '2 hours ago',
      keywords: ['customer service', 'helpful', 'seamless'],
      emotion: 'Delighted'
    },
    {
      id: '2',
      customer: 'Michael T.',
      comment: 'My bill keeps showing unexpected charges. I\'ve called three times and still haven\'t gotten a clear explanation. This is really frustrating.',
      sentiment: 'negative',
      category: 'Billing',
      rating: 2,
      timestamp: '4 hours ago',
      keywords: ['billing', 'charges', 'frustrating'],
      emotion: 'Frustrated'
    },
    {
      id: '3',
      customer: 'Jennifer L.',
      comment: 'The 5G coverage in downtown Seattle is amazing! Consistently getting 300+ Mbps speeds. Huge improvement over my previous carrier.',
      sentiment: 'positive',
      category: 'Network',
      rating: 5,
      timestamp: '5 hours ago',
      keywords: ['5G', 'coverage', 'speed'],
      emotion: 'Satisfied'
    },
    {
      id: '4',
      customer: 'David R.',
      comment: 'The new app update is great! Love the simplified billing section and the ability to track my data usage in real-time. Very user-friendly.',
      sentiment: 'positive',
      category: 'App',
      rating: 4,
      timestamp: '6 hours ago',
      keywords: ['app', 'update', 'user-friendly'],
      emotion: 'Happy'
    },
    {
      id: '5',
      customer: 'Lisa K.',
      comment: 'Signal keeps dropping in my neighborhood. Called support and they said there\'s a tower issue but no timeline for fix. Not acceptable.',
      sentiment: 'negative',
      category: 'Network',
      rating: 1,
      timestamp: '8 hours ago',
      keywords: ['signal', 'network', 'tower issue'],
      emotion: 'Angry'
    },
    {
      id: '6',
      customer: 'Robert P.',
      comment: 'Visited the store on 5th Avenue. Staff was incredibly helpful in setting up my new phone and transferring all my data. No pressure to buy extras.',
      sentiment: 'positive',
      category: 'Store',
      rating: 5,
      timestamp: '10 hours ago',
      keywords: ['store', 'staff', 'helpful'],
      emotion: 'Pleased'
    },
    {
      id: '7',
      customer: 'Amanda G.',
      comment: 'International roaming is affordable and works well. Used it in Europe last month and had great coverage everywhere. Highly recommend!',
      sentiment: 'positive',
      category: 'Services',
      rating: 5,
      timestamp: '12 hours ago',
      keywords: ['roaming', 'international', 'coverage'],
      emotion: 'Delighted'
    },
    {
      id: '8',
      customer: 'Carlos H.',
      comment: 'The phone I bought has been buggy since day one. Screen freezes constantly. Exchange process was smooth though, credit to the support team.',
      sentiment: 'neutral',
      category: 'Device',
      rating: 3,
      timestamp: '1 day ago',
      keywords: ['device', 'buggy', 'support'],
      emotion: 'Mixed'
    }
  ];

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return <ThumbsUp className="w-4 h-4 text-green-600" />;
      case 'negative':
        return <ThumbsDown className="w-4 h-4 text-red-600" />;
      default:
        return <MessageSquare className="w-4 h-4 text-gray-600" />;
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'border-green-200 bg-green-50';
      case 'negative':
        return 'border-red-200 bg-red-50';
      default:
        return 'border-gray-200 bg-gray-50';
    }
  };

  const getSentimentBadgeColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'bg-green-600 text-white';
      case 'negative':
        return 'bg-red-600 text-white';
      default:
        return 'bg-gray-600 text-white';
    }
  };

  const filteredVerbatims = verbatims.filter(v => {
    const sentimentMatch = filterSentiment === 'all' || v.sentiment === filterSentiment;
    const categoryMatch = filterCategory === 'all' || v.category === filterCategory;
    const searchMatch = searchQuery === '' || 
      v.comment.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.keywords.some(k => k.toLowerCase().includes(searchQuery.toLowerCase()));
    return sentimentMatch && categoryMatch && searchMatch;
  });

  const sentimentDistribution = {
    positive: verbatims.filter(v => v.sentiment === 'positive').length,
    negative: verbatims.filter(v => v.sentiment === 'negative').length,
    neutral: verbatims.filter(v => v.sentiment === 'neutral').length
  };

  const totalVerbatims = verbatims.length;

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Comments</p>
                <p className="text-purple-900">{totalVerbatims.toLocaleString()}</p>
              </div>
              <MessageSquare className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Positive</p>
                <p className="text-green-900">{sentimentDistribution.positive} ({((sentimentDistribution.positive / totalVerbatims) * 100).toFixed(2)}%)</p>
              </div>
              <ThumbsUp className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-50 to-orange-50 border-red-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Negative</p>
                <p className="text-red-900">{sentimentDistribution.negative} ({((sentimentDistribution.negative / totalVerbatims) * 100).toFixed(2)}%)</p>
              </div>
              <ThumbsDown className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Neutral</p>
                <p className="text-blue-900">{sentimentDistribution.neutral} ({((sentimentDistribution.neutral / totalVerbatims) * 100).toFixed(2)}%)</p>
              </div>
              <MessageSquare className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Key Themes Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-pink-600" />
            Key Themes & Topics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {themes.map((theme, index) => (
              <motion.div
                key={theme.theme}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`p-4 rounded-lg bg-gradient-to-br ${theme.color} text-white`}
              >
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-medium">{theme.theme}</h4>
                  <Badge className="bg-white/20 text-white">
                    {theme.mentions}
                  </Badge>
                </div>
                
                <div className="space-y-2">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-white/80">Sentiment</span>
                      <span className="font-medium">{theme.sentiment.toFixed(2)}%</span>
                    </div>
                    <Progress value={theme.sentiment} className="h-2 bg-white/20" />
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-white/80">Trend</span>
                    <span className="flex items-center gap-1">
                      {theme.trend >= 0 ? (
                        <TrendingUp className="w-3 h-3" />
                      ) : (
                        <TrendingDown className="w-3 h-3" />
                      )}
                      {theme.trend >= 0 ? '+' : ''}{theme.trend.toFixed(2)}%
                    </span>
                  </div>
                  
                  <div className="flex flex-wrap gap-1 mt-3">
                    {theme.topKeywords.map(keyword => (
                      <span key={keyword} className="text-xs px-2 py-1 bg-white/20 rounded-full">
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Customer Verbatims */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Quote className="w-5 h-5 text-pink-600" />
              Customer Verbatims
            </CardTitle>
            <Badge className="bg-pink-600 text-white">
              {filteredVerbatims.length} of {totalVerbatims}
            </Badge>
          </div>
          
          {/* Filters */}
          <div className="flex flex-wrap gap-3 mt-4">
            <div className="flex-1 min-w-[200px]">
              <Input
                placeholder="Search comments, keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
                icon={<Search className="w-4 h-4" />}
              />
            </div>
            
            <Select value={filterSentiment} onValueChange={setFilterSentiment}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Sentiment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sentiment</SelectItem>
                <SelectItem value="positive">Positive</SelectItem>
                <SelectItem value="negative">Negative</SelectItem>
                <SelectItem value="neutral">Neutral</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Customer Service">Customer Service</SelectItem>
                <SelectItem value="Network">Network</SelectItem>
                <SelectItem value="Billing">Billing</SelectItem>
                <SelectItem value="App">App</SelectItem>
                <SelectItem value="Store">Store</SelectItem>
                <SelectItem value="Device">Device</SelectItem>
                <SelectItem value="Services">Services</SelectItem>
              </SelectContent>
            </Select>
            
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => {
                setFilterSentiment('all');
                setFilterCategory('all');
                setSearchQuery('');
              }}
            >
              <Filter className="w-4 h-4 mr-2" />
              Clear Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {filteredVerbatims.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No comments match your filters</p>
            </div>
          ) : (
            filteredVerbatims.map((verbatim, index) => (
              <motion.div
                key={verbatim.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`p-4 rounded-lg border-2 ${getSentimentColor(verbatim.sentiment)}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    {getSentimentIcon(verbatim.sentiment)}
                    <div>
                      <p className="font-medium text-gray-900">{verbatim.customer}</p>
                      <p className="text-xs text-gray-600">{verbatim.timestamp}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className={getSentimentBadgeColor(verbatim.sentiment)}>
                      {verbatim.sentiment}
                    </Badge>
                    <Badge variant="outline">
                      {verbatim.category}
                    </Badge>
                  </div>
                </div>
                
                <p className="text-gray-700 mb-3 leading-relaxed italic">
                  "{verbatim.comment}"
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < verbatim.rating
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">
                      {verbatim.rating}.00/5.00
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {verbatim.emotion}
                    </Badge>
                    {verbatim.keywords.slice(0, 2).map(keyword => (
                      <span key={keyword} className="text-xs px-2 py-1 bg-gray-200 rounded-full text-gray-700">
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))
          )}
          
          {filteredVerbatims.length > 0 && (
            <div className="flex justify-center pt-4">
              <Button variant="outline">
                Load More Comments
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
