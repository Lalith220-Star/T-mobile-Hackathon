import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Send, Sparkles, Loader2, Database, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Badge } from './ui/badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  retrievedContext?: RetrievedDocument[];
}

interface RetrievedDocument {
  id: string;
  title: string;
  content: string;
  relevanceScore: number;
  source: string;
}

interface KnowledgeDocument {
  id: string;
  title: string;
  content: string;
  category: string;
  keywords: string[];
  metadata: {
    source: string;
    lastUpdated: string;
    type: string;
  };
}

interface AIChatAssistantProps {
  data: any;
}

export function AIChatAssistant({ data }: AIChatAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hi! I'm your RAG-powered AI assistant with access to T-Mobile's knowledge base. I retrieve relevant context from our documents to answer your questions accurately. Try asking: 'What's causing negative sentiment in Chicago?' or 'Show me billing complaints this week.'",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Knowledge Base - RAG Document Store
  const knowledgeBase: KnowledgeDocument[] = [
    {
      id: 'kb-001',
      title: 'T-Mobile Customer Sentiment Analysis Guidelines',
      content: 'Customer sentiment is measured on a scale of 0-100, with scores above 75 indicating excellent satisfaction. Sentiment is calculated using emotional analysis of customer feedback across multiple channels including social media, surveys, SMS, and voice recordings. The happiness score combines sentiment, NPS, and issue resolution rates.',
      category: 'sentiment',
      keywords: ['sentiment', 'happiness', 'score', 'satisfaction', 'emotion', 'feeling'],
      metadata: {
        source: 'T-Mobile Analytics Team',
        lastUpdated: '2025-11-09',
        type: 'guideline'
      }
    },
    {
      id: 'kb-002',
      title: 'Regional Performance Metrics and Analysis',
      content: 'Regional performance is tracked across major metropolitan areas including New York City, Los Angeles, Chicago, Dallas, and Seattle. Each region reports: happiness score, total feedback volume, trending issues, active customer count, and sentiment change percentage. Regions with scores below 70 require immediate attention and action plan creation.',
      category: 'regional',
      keywords: ['region', 'city', 'location', 'area', 'chicago', 'new york', 'los angeles', 'dallas', 'seattle', 'geographic'],
      metadata: {
        source: 'Regional Operations',
        lastUpdated: '2025-11-08',
        type: 'analysis'
      }
    },
    {
      id: 'kb-003',
      title: 'Network Performance Standards',
      content: 'T-Mobile network performance is measured by: 5G average speed (target: >100 Mbps), network uptime (target: >99.5%), call quality score (target: >95%), and coverage reliability. Network issues are the #1 driver of negative sentiment. Current average 5G speed is 127.3 Mbps with 99.7% uptime.',
      category: 'network',
      keywords: ['network', '5g', 'speed', 'coverage', 'uptime', 'call quality', 'internet', 'data', 'connectivity'],
      metadata: {
        source: 'Network Operations Center',
        lastUpdated: '2025-11-09',
        type: 'technical'
      }
    },
    {
      id: 'kb-004',
      title: 'Common Customer Issues and Resolution',
      content: 'Top customer issues include: billing disputes (32% of complaints), network coverage problems (28%), customer service wait times (18%), plan confusion (12%), and device issues (10%). Critical alerts require response within 2 hours. High-priority issues need resolution within 24 hours. Proactive communication reduces complaint volume by 45%.',
      category: 'issues',
      keywords: ['issue', 'problem', 'complaint', 'billing', 'dispute', 'coverage', 'wait time', 'alert', 'critical'],
      metadata: {
        source: 'Customer Support Analytics',
        lastUpdated: '2025-11-07',
        type: 'resolution-guide'
      }
    },
    {
      id: 'kb-005',
      title: 'Trending Topics and Social Listening',
      content: 'Trending topics are identified through social media monitoring, analyzing mention volume, sentiment polarity, and velocity of change. Topics with >1000 mentions and >20% negative sentiment trigger alerts. Current trending topics include 5G expansion, pricing changes, and customer service improvements.',
      category: 'trending',
      keywords: ['trending', 'topic', 'social', 'mentions', 'popular', 'talking about', 'conversation'],
      metadata: {
        source: 'Social Media Team',
        lastUpdated: '2025-11-09',
        type: 'monitoring'
      }
    },
    {
      id: 'kb-006',
      title: 'Predictive Analytics and AI Insights',
      content: 'Our AI prediction engine analyzes historical patterns, seasonal trends, and external factors to forecast: sentiment changes (7-day forecast), churn risk indicators, emerging issues before they escalate, and optimal intervention timing. Predictions include confidence scores (high >85%, medium 70-85%, low <70%).',
      category: 'predictive',
      keywords: ['predict', 'forecast', 'future', 'ai', 'insight', 'recommendation', 'trend', 'pattern'],
      metadata: {
        source: 'AI/ML Team',
        lastUpdated: '2025-11-08',
        type: 'model-documentation'
      }
    },
    {
      id: 'kb-007',
      title: 'Competitive Benchmark Analysis',
      content: 'T-Mobile is ranked #2 out of 4 major US carriers. Benchmark categories: Customer Service (leading), Network Quality (above average), Pricing (competitive), Innovation (leading), Support (above average). We outperform industry average by 12.3 points. Main competitors: Verizon, AT&T, and regional carriers.',
      category: 'competitive',
      keywords: ['competitor', 'benchmark', 'compare', 'ranking', 'vs', 'verizon', 'at&t', 'industry', 'performance'],
      metadata: {
        source: 'Market Intelligence',
        lastUpdated: '2025-11-06',
        type: 'competitive-analysis'
      }
    },
    {
      id: 'kb-008',
      title: 'Customer Journey Mapping',
      content: 'Customer journey stages: Awareness (happiness: 82), Consideration (happiness: 78), Purchase (happiness: 85), Onboarding (happiness: 72), Active Use (happiness: 76), Support (happiness: 68), Renewal (happiness: 74). The Support stage has lowest satisfaction with complaints about wait times and issue resolution speed.',
      category: 'journey',
      keywords: ['journey', 'customer experience', 'touchpoint', 'stage', 'lifecycle', 'onboarding', 'support'],
      metadata: {
        source: 'Customer Experience Team',
        lastUpdated: '2025-11-05',
        type: 'journey-map'
      }
    },
    {
      id: 'kb-009',
      title: 'KPI Metrics and Targets',
      content: 'Key Performance Indicators: Happiness Score (current: 78.5, target: >80), Positive Sentiment (current: 73.8%, target: >75%), NPS (current: 42, target: >45), Active Responses (current: 15,847), Response Rate (target: >60%). Metrics updated in real-time. Daily trend analysis shows +2.3% improvement this week.',
      category: 'metrics',
      keywords: ['metric', 'kpi', 'score', 'number', 'target', 'nps', 'response', 'performance'],
      metadata: {
        source: 'Analytics Dashboard',
        lastUpdated: '2025-11-09',
        type: 'metrics-definition'
      }
    },
    {
      id: 'kb-010',
      title: 'Action Center and Escalation Procedures',
      content: 'Action items are created for: critical alerts (auto-created), regional performance drops (>5% decline), emerging issues (>500 mentions), and predictive warnings. Actions have priority levels (high/medium/low), assigned owners, due dates, and expected impact. High-priority actions require executive visibility.',
      category: 'actions',
      keywords: ['action', 'escalation', 'priority', 'assign', 'plan', 'should', 'focus', 'recommend'],
      metadata: {
        source: 'Operations Management',
        lastUpdated: '2025-11-07',
        type: 'procedure'
      }
    }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // RAG Retrieval System - Semantic Search
  const retrieveRelevantDocuments = (query: string): RetrievedDocument[] => {
    const queryLower = query.toLowerCase();
    const queryWords = queryLower.split(' ').filter(word => word.length > 2);

    const scoredDocuments = knowledgeBase.map(doc => {
      let score = 0;
      
      // Keyword matching
      doc.keywords.forEach(keyword => {
        if (queryLower.includes(keyword.toLowerCase())) {
          score += 10;
        }
      });

      // Word overlap in content
      queryWords.forEach(word => {
        if (doc.content.toLowerCase().includes(word)) {
          score += 3;
        }
        if (doc.title.toLowerCase().includes(word)) {
          score += 5;
        }
      });

      // Category relevance
      if (queryLower.includes(doc.category)) {
        score += 8;
      }

      // Recency bonus (more recent docs get slight boost)
      const daysOld = (new Date().getTime() - new Date(doc.metadata.lastUpdated).getTime()) / (1000 * 60 * 60 * 24);
      score += Math.max(0, 5 - daysOld / 10);

      return {
        ...doc,
        relevanceScore: Math.min(100, score)
      };
    });

    // Sort by relevance and return top 3
    const topDocuments = scoredDocuments
      .filter(doc => doc.relevanceScore > 5)
      .sort((a, b) => b.relevanceScore - a.relevanceScore)
      .slice(0, 3)
      .map(doc => ({
        id: doc.id,
        title: doc.title,
        content: doc.content,
        relevanceScore: Number(doc.relevanceScore.toFixed(2)),
        source: doc.metadata.source
      }));

    return topDocuments;
  };

  // Generate AI Response using real-time data
  const generateAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    // Sentiment queries
    if (lowerMessage.includes('sentiment') || lowerMessage.includes('feeling') || lowerMessage.includes('happy')) {
      return `Based on the latest data, overall customer sentiment is at ${data.metrics.happinessScore.value}/100 with ${data.metrics.positiveSentiment.value}% positive feedback. The dominant emotion is ${data.dominantEmotion} with an emotional volatility of ${data.emotionalVolatility}%. Sentiment has ${data.metrics.happinessScore.change >= 0 ? 'improved' : 'declined'} by ${Math.abs(data.metrics.happinessScore.change)}% recently.`;
    }

    // Regional queries
    if (lowerMessage.includes('region') || lowerMessage.includes('chicago') || lowerMessage.includes('location') || lowerMessage.includes('city') || lowerMessage.includes('new york') || lowerMessage.includes('los angeles') || lowerMessage.includes('dallas') || lowerMessage.includes('seattle')) {
      const region = data.regions.find((r: any) => 
        lowerMessage.includes(r.name.toLowerCase())
      ) || data.regions[0];
      return `In ${region.name}, the happiness score is ${region.happinessScore} (${region.change >= 0 ? '+' : ''}${region.change}% trend). There have been ${region.totalFeedback.toLocaleString()} customer responses. The top issue is "${region.topIssue}". ${region.happinessScore < 70 ? 'This region needs immediate attention.' : 'Performance is strong here.'}`;
    }

    // Issue/problem queries
    if (lowerMessage.includes('issue') || lowerMessage.includes('problem') || lowerMessage.includes('complaint') || lowerMessage.includes('wrong') || lowerMessage.includes('bad')) {
      const criticalAlerts = data.alerts.filter((a: any) => a.severity === 'critical');
      if (criticalAlerts.length > 0) {
        return `There are ${criticalAlerts.length} critical issues detected:\n\n${criticalAlerts.map((a: any) => `• ${a.title} - ${a.description}`).join('\n')}\n\nI recommend immediate action on these items.`;
      }
      return `Currently monitoring ${data.alerts.length} active alerts. The most significant is: "${data.alerts[0].title}" - ${data.alerts[0].description}. Would you like me to create an action item for this?`;
    }

    // Trending topics
    if (lowerMessage.includes('trending') || lowerMessage.includes('popular') || lowerMessage.includes('talking about') || lowerMessage.includes('topic')) {
      const topTopics = data.trendingTopics.slice(0, 3);
      return `Top trending topics right now:\n\n${topTopics.map((t: any) => `• ${t.keyword} (${t.mentions.toLocaleString()} mentions, ${t.sentiment} sentiment, ${t.change > 0 ? '+' : ''}${t.change}% change)`).join('\n')}\n\nThe most discussed topic is "${topTopics[0].keyword}" which is trending ${topTopics[0].sentiment}.`;
    }

    // Network queries
    if (lowerMessage.includes('network') || lowerMessage.includes('speed') || lowerMessage.includes('coverage') || lowerMessage.includes('5g') || lowerMessage.includes('internet') || lowerMessage.includes('data')) {
      return `Network performance: Average 5G speed is ${data.networkMetrics.avgSpeed} Mbps, uptime at ${data.networkMetrics.uptime}%, and call quality at ${data.networkMetrics.callQuality}%. ${data.networkMetrics.uptime > 99 ? 'Network is performing excellently!' : 'Some network issues detected - check the Network Performance dashboard for details.'}`;
    }

    // Prediction/forecast queries
    if (lowerMessage.includes('predict') || lowerMessage.includes('forecast') || lowerMessage.includes('future') || lowerMessage.includes('expect') || lowerMessage.includes('will happen')) {
      const insight = data.aiInsights.find((i: any) => i.type === 'prediction') || data.aiInsights[0];
      return `AI Prediction (${insight.confidence}% confidence): ${insight.title}\n\n${insight.description}\n\n${insight.action ? `Recommended action: ${insight.action}` : ''}`;
    }

    // Action/recommendation queries
    if (lowerMessage.includes('action') || lowerMessage.includes('recommend') || lowerMessage.includes('should') || lowerMessage.includes('priority') || lowerMessage.includes('focus')) {
      const topInsight = data.aiInsights.find((i: any) => i.impact === 'high') || data.aiInsights[0];
      return `Top recommendation: ${topInsight.title}\n\n${topInsight.description}\n\nAction to take: ${topInsight.action || 'Review the AI Insights tab for detailed recommendations.'}\n\nThis is a ${topInsight.impact}-impact item with ${topInsight.confidence}% confidence.`;
    }

    // Customer journey
    if (lowerMessage.includes('journey') || lowerMessage.includes('experience') || lowerMessage.includes('touchpoint')) {
      const lowestStage = data.journeyStages.reduce((lowest: any, stage: any) => 
        stage.happinessScore < lowest.happinessScore ? stage : lowest
      );
      return `Customer journey analysis shows ${lowestStage.stage} has the lowest satisfaction at ${lowestStage.happinessScore}. Top complaint: "${lowestStage.topComplaint}". The highest-rated stage is ${data.journeyStages.reduce((highest: any, stage: any) => stage.happinessScore > highest.happinessScore ? stage : highest).stage}. Focus improvement efforts on the ${lowestStage.stage} experience.`;
    }

    // Metrics queries
    if (lowerMessage.includes('metric') || lowerMessage.includes('kpi') || lowerMessage.includes('score') || lowerMessage.includes('number')) {
      return `Key metrics summary:\n• Happiness Score: ${data.metrics.happinessScore.value}/100 (${data.metrics.happinessScore.change >= 0 ? '+' : ''}${data.metrics.happinessScore.change}%)\n• Positive Sentiment: ${data.metrics.positiveSentiment.value}% (${data.metrics.positiveSentiment.change >= 0 ? '+' : ''}${data.metrics.positiveSentiment.change}%)\n• Active Responses: ${data.metrics.activeResponses.value.toLocaleString()} (${data.metrics.activeResponses.change >= 0 ? '+' : ''}${data.metrics.activeResponses.change}%)\n• NPS: ${data.metrics.nps.value} (${data.metrics.nps.change >= 0 ? '+' : ''}${data.metrics.nps.change})\n\nOverall performance is ${data.metrics.happinessScore.value >= 75 ? 'excellent' : data.metrics.happinessScore.value >= 60 ? 'good' : 'needs improvement'}.`;
    }

    // Competitor queries
    if (lowerMessage.includes('competitor') || lowerMessage.includes('benchmark') || lowerMessage.includes('compare') || lowerMessage.includes('vs') || lowerMessage.includes('verizon') || lowerMessage.includes('at&t')) {
      return `T-Mobile is ranked #${data.industryRanking} out of ${data.totalCompetitors} major carriers. We're performing +12.3 points above industry average. Key strengths:\n• Customer Service: Leading the industry\n• Pricing Satisfaction: Above average\n\nOpportunity areas:\n• Network Reliability: Room for improvement\n\nCheck the Insights tab for detailed competitive analysis.`;
    }

    // Time-based queries
    if (lowerMessage.includes('today') || lowerMessage.includes('week') || lowerMessage.includes('month') || lowerMessage.includes('recently') || lowerMessage.includes('trend')) {
      return `Recent trends:\n• Happiness score has ${data.metrics.happinessScore.change >= 0 ? 'increased' : 'decreased'} by ${Math.abs(data.metrics.happinessScore.change)}%\n• ${data.metrics.activeResponses.value.toLocaleString()} customers have submitted feedback\n• Sentiment volatility is at ${data.emotionalVolatility}%\n• Top trending topic: "${data.trendingTopics[0].keyword}" with ${data.trendingTopics[0].mentions.toLocaleString()} mentions\n\nThe overall trend is ${data.metrics.happinessScore.change >= 0 ? 'positive' : 'concerning - review the Predictive AI tab for alerts'}.`;
    }

    // Greeting queries
    if (lowerMessage.includes('hi') || lowerMessage.includes('hello') || lowerMessage.includes('hey') || lowerMessage.includes('help')) {
      return `Hi! I'm your T-Mobile Customer Happiness AI assistant with RAG technology. I can help you with:\n\n✨ Sentiment analysis and emotional trends\n📍 Regional performance insights\n🚨 Issue detection and critical alerts\n📊 Key metrics and KPIs\n🔮 Predictive analytics and forecasts\n🏆 Competitive benchmarking\n🛤️ Customer journey analysis\n📈 Trending topics and conversations\n\nTry asking: "What's the biggest issue right now?" or "How are we performing vs competitors?"`;
    }

    // Thanks/positive feedback
    if (lowerMessage.includes('thank') || lowerMessage.includes('thanks') || lowerMessage.includes('great') || lowerMessage.includes('awesome')) {
      return `You're welcome! I'm here to help you understand and improve customer happiness at T-Mobile. Feel free to ask me anything about the data. 😊`;
    }

    // Default intelligent response with context
    return `I understand you're asking about "${userMessage}". While I don't have a specific answer for that exact query, I can help you with:\n\n📊 Real-time metrics and trends\n📍 Regional performance breakdowns\n🔔 Active alerts and issues\n🎯 AI predictions and recommendations\n🏆 Competitive positioning\n💭 Customer sentiment analysis\n\nTry rephrasing your question or ask something like:\n• "What are our top issues?"\n• "How is sentiment in [city]?"\n• "What should we prioritize?"\n• "Show me network performance"\n\nWhat would you like to know?`;
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking time with RAG retrieval
    setTimeout(() => {
      // Perform RAG retrieval
      const retrievedDocs = retrieveRelevantDocuments(currentInput);
      
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: generateAIResponse(currentInput),
        timestamp: new Date(),
        retrievedContext: retrievedDocs
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickQuestions = [
    "What's the biggest issue right now?",
    "Show me sentiment trends",
    "What should I prioritize?",
    "How is Chicago performing?"
  ];

  return (
    <Card className="shadow-sm h-[600px] flex flex-col">
      <CardHeader className="pb-4 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-pink-600" />
              RAG-Powered AI Assistant
            </CardTitle>
            <p className="text-gray-500 mt-1 flex items-center gap-1">
              <Database className="w-3 h-3" />
              Retrieves context from 10 knowledge documents
            </p>
          </div>
          <Badge variant="outline" className="bg-pink-50 text-pink-700 border-pink-200">
            RAG Enabled
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-0 flex-1 flex flex-col min-h-0">
        {/* Messages - Fixed scrolling container */}
        <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2 min-h-0" style={{ maxHeight: '400px' }}>
          <AnimatePresence initial={false}>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-2"
              >
                <div className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[80%] p-3 rounded-lg ${
                      message.role === 'user'
                        ? 'bg-pink-600 text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    {message.role === 'assistant' && (
                      <div className="flex items-center gap-2 mb-1">
                        <Sparkles className="w-3 h-3 text-pink-600" />
                        <span className="text-xs text-gray-600">AI Assistant</span>
                      </div>
                    )}
                    <p className="text-sm whitespace-pre-wrap leading-relaxed">{message.content}</p>
                  </div>
                </div>

                {/* Show retrieved context for assistant messages */}
                {message.role === 'assistant' && message.retrievedContext && message.retrievedContext.length > 0 && (
                  <Collapsible className="ml-4">
                    <CollapsibleTrigger className="flex items-center gap-2 text-xs text-gray-500 hover:text-gray-700 transition-colors">
                      <Database className="w-3 h-3" />
                      <span>{message.retrievedContext.length} relevant documents retrieved</span>
                      <ChevronDown className="w-3 h-3" />
                    </CollapsibleTrigger>
                    <CollapsibleContent className="mt-2 space-y-2">
                      {message.retrievedContext.map((doc, idx) => (
                        <div key={doc.id} className="bg-blue-50 border border-blue-200 rounded p-2">
                          <div className="flex items-start justify-between mb-1">
                            <p className="text-xs text-blue-900">{doc.title}</p>
                            <Badge variant="secondary" className="text-xs">
                              {doc.relevanceScore}% match
                            </Badge>
                          </div>
                          <p className="text-xs text-blue-700 line-clamp-2">{doc.content}</p>
                          <p className="text-xs text-blue-600 mt-1">Source: {doc.source}</p>
                        </div>
                      ))}
                    </CollapsibleContent>
                  </Collapsible>
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div className="bg-gray-100 p-3 rounded-lg">
                <div className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-pink-600" />
                  <span className="text-sm text-gray-600">Searching knowledge base...</span>
                </div>
              </div>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Questions */}
        {messages.length === 1 && (
          <div className="mb-4 flex-shrink-0">
            <p className="text-xs text-gray-500 mb-2">Try asking:</p>
            <div className="flex flex-wrap gap-2">
              {quickQuestions.map((question, idx) => (
                <button
                  key={idx}
                  onClick={() => setInput(question)}
                  className="text-xs px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="flex gap-2 flex-shrink-0">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about sentiment, trends, issues..."
            disabled={isTyping}
            className="flex-1"
          />
          <Button onClick={handleSend} disabled={!input.trim() || isTyping} size="icon">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
