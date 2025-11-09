import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'npm:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';

const app = new Hono();

// Middleware
app.use('*', cors());
app.use('*', logger(console.log));

// Initialize Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
);

// Prefix for all routes
const prefix = '/make-server-fa121015';

// ============================================
// Data Models & Types
// ============================================

interface FeedbackSubmission {
  sentiment: 'positive' | 'neutral' | 'negative';
  emotion?: 'joy' | 'trust' | 'frustration' | 'disappointment' | 'excitement' | 'concern';
  message: string;
  location: string;
  category: string; // 'network', 'billing', 'support', 'general'
  rating?: number; // 1-5
  customerId?: string;
  metadata?: Record<string, any>;
}

interface NetworkMetric {
  region: string;
  speed: number;
  uptime: number;
  callQuality: number;
  timestamp: number;
}

// ============================================
// Helper Functions
// ============================================

function calculateHappinessScore(feedbacks: FeedbackSubmission[]): number {
  if (feedbacks.length === 0) return 0;
  
  const sentimentScores = {
    positive: 100,
    neutral: 50,
    negative: 0
  };
  
  const total = feedbacks.reduce((sum, fb) => sum + sentimentScores[fb.sentiment], 0);
  return Math.round(total / feedbacks.length);
}

function analyzeSentiment(feedbacks: FeedbackSubmission[]) {
  const total = feedbacks.length || 1;
  const counts = {
    positive: feedbacks.filter(f => f.sentiment === 'positive').length,
    neutral: feedbacks.filter(f => f.sentiment === 'neutral').length,
    negative: feedbacks.filter(f => f.sentiment === 'negative').length
  };
  
  return {
    positive: Math.round((counts.positive / total) * 100),
    neutral: Math.round((counts.neutral / total) * 100),
    negative: Math.round((counts.negative / total) * 100)
  };
}

function analyzeEmotions(feedbacks: FeedbackSubmission[]) {
  const emotionCounts: Record<string, number> = {
    joy: 0,
    trust: 0,
    frustration: 0,
    disappointment: 0,
    excitement: 0,
    concern: 0
  };
  
  feedbacks.forEach(fb => {
    if (fb.emotion && emotionCounts[fb.emotion] !== undefined) {
      emotionCounts[fb.emotion]++;
    }
  });
  
  const total = feedbacks.length || 1;
  
  return Object.entries(emotionCounts).map(([emotion, count]) => ({
    emotion: emotion.charAt(0).toUpperCase() + emotion.slice(1),
    current: Math.round((count / total) * 100),
    previous: Math.round((count / total) * 100 * 0.9) // Simulated previous value
  }));
}

function getTrendingTopics(feedbacks: FeedbackSubmission[]) {
  const keywords: Record<string, { count: number; sentiment: Record<string, number> }> = {};
  
  // Extract keywords from messages (simplified)
  const commonKeywords = ['5g', 'speed', 'billing', 'support', 'network', 'coverage', 'service', 'price'];
  
  feedbacks.forEach(fb => {
    const messageLower = fb.message.toLowerCase();
    commonKeywords.forEach(keyword => {
      if (messageLower.includes(keyword)) {
        if (!keywords[keyword]) {
          keywords[keyword] = { count: 0, sentiment: { positive: 0, neutral: 0, negative: 0 } };
        }
        keywords[keyword].count++;
        keywords[keyword].sentiment[fb.sentiment]++;
      }
    });
  });
  
  return Object.entries(keywords)
    .map(([keyword, data]) => {
      const dominantSentiment = Object.entries(data.sentiment)
        .reduce((a, b) => a[1] > b[1] ? a : b)[0] as 'positive' | 'neutral' | 'negative';
      
      return {
        id: `topic-${keyword}`,
        keyword: keyword.charAt(0).toUpperCase() + keyword.slice(1),
        mentions: data.count,
        sentiment: dominantSentiment,
        change: Math.round((Math.random() - 0.5) * 30)
      };
    })
    .sort((a, b) => b.mentions - a.mentions)
    .slice(0, 5);
}

// ============================================
// API Endpoints
// ============================================

// Sign up endpoint
app.post(`${prefix}/signup`, async (c) => {
  try {
    const { email, password, name, role, team } = await c.req.json();
    
    if (!email || !password || !name) {
      return c.json({ error: 'Missing required fields: email, password, name' }, 400);
    }
    
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { 
        name,
        role: role || 'Customer Support Specialist',
        team: team || 'Customer Care Team',
        shift: '9:00 AM - 5:00 PM EST'
      },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });
    
    if (error) {
      console.error('Error creating user during sign up:', error);
      return c.json({ error: 'Failed to create user', details: String(error) }, 400);
    }
    
    console.log(`Created new user: ${email}`);
    
    return c.json({ 
      success: true, 
      user: {
        id: data.user.id,
        email: data.user.email,
        name: data.user.user_metadata.name,
        role: data.user.user_metadata.role,
        team: data.user.user_metadata.team
      }
    });
  } catch (error) {
    console.error('Error in signup endpoint:', error);
    return c.json({ error: 'Failed to process signup', details: String(error) }, 500);
  }
});

// Upload audio file
app.post(`${prefix}/upload-audio`, async (c) => {
  try {
    const formData = await c.req.formData();
    const audioFile = formData.get('audio') as File;
    
    if (!audioFile) {
      return c.json({ error: 'No audio file provided' }, 400);
    }
    
    // Create bucket if it doesn't exist
    const bucketName = 'make-fa121015-audio';
    const { data: buckets } = await supabase.storage.listBuckets();
    const bucketExists = buckets?.some(bucket => bucket.name === bucketName);
    
    if (!bucketExists) {
      const { error: createError } = await supabase.storage.createBucket(bucketName, {
        public: false,
        fileSizeLimit: 10485760 // 10MB
      });
      
      if (createError) {
        console.error('Error creating bucket:', createError);
        return c.json({ error: 'Failed to create storage bucket', details: String(createError) }, 500);
      }
    }
    
    // Upload file
    const fileName = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}.webm`;
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from(bucketName)
      .upload(fileName, audioFile, {
        contentType: 'audio/webm',
        upsert: false
      });
    
    if (uploadError) {
      console.error('Error uploading audio:', uploadError);
      return c.json({ error: 'Failed to upload audio', details: String(uploadError) }, 500);
    }
    
    // Create signed URL (valid for 1 year)
    const { data: signedUrlData, error: signedUrlError } = await supabase.storage
      .from(bucketName)
      .createSignedUrl(fileName, 31536000); // 1 year in seconds
    
    if (signedUrlError) {
      console.error('Error creating signed URL:', signedUrlError);
      return c.json({ error: 'Failed to create signed URL', details: String(signedUrlError) }, 500);
    }
    
    console.log(`Uploaded audio file: ${fileName}`);
    
    return c.json({ 
      success: true, 
      url: signedUrlData.signedUrl,
      fileName 
    });
  } catch (error) {
    console.error('Error in audio upload endpoint:', error);
    return c.json({ error: 'Failed to process audio upload', details: String(error) }, 500);
  }
});

// Submit customer feedback
app.post(`${prefix}/feedback`, async (c) => {
  try {
    const feedback: FeedbackSubmission = await c.req.json();
    
    // Validate required fields
    if (!feedback.sentiment || !feedback.message || !feedback.location) {
      return c.json({ error: 'Missing required fields: sentiment, message, location' }, 400);
    }
    
    // Store feedback with timestamp
    const timestamp = Date.now();
    const feedbackKey = `feedback:${timestamp}:${Math.random().toString(36).substr(2, 9)}`;
    
    await kv.set(feedbackKey, {
      ...feedback,
      timestamp
    });
    
    console.log(`Stored feedback: ${feedbackKey}`);
    
    return c.json({ 
      success: true, 
      message: 'Feedback submitted successfully',
      id: feedbackKey 
    });
  } catch (error) {
    console.error('Error submitting feedback:', error);
    return c.json({ error: 'Failed to submit feedback', details: String(error) }, 500);
  }
});

// Submit network metrics
app.post(`${prefix}/network-metrics`, async (c) => {
  try {
    const metrics: NetworkMetric = await c.req.json();
    
    const timestamp = Date.now();
    const metricsKey = `network:${metrics.region}:${timestamp}`;
    
    await kv.set(metricsKey, {
      ...metrics,
      timestamp
    });
    
    return c.json({ success: true, message: 'Network metrics submitted' });
  } catch (error) {
    console.error('Error submitting network metrics:', error);
    return c.json({ error: 'Failed to submit metrics', details: String(error) }, 500);
  }
});

// Get dashboard data
app.get(`${prefix}/dashboard`, async (c) => {
  try {
    const timeRange = parseInt(c.req.query('hours') || '24');
    const cutoffTime = Date.now() - (timeRange * 60 * 60 * 1000);
    
    // Fetch all feedback from the last N hours
    const allFeedback = await kv.getByPrefix('feedback:');
    const recentFeedback = allFeedback
      .filter((item: any) => item.timestamp >= cutoffTime)
      .sort((a: any, b: any) => b.timestamp - a.timestamp);
    
    // Calculate metrics
    const happinessScore = calculateHappinessScore(recentFeedback);
    const sentimentBreakdown = analyzeSentiment(recentFeedback);
    const emotions = analyzeEmotions(recentFeedback);
    const trendingTopics = getTrendingTopics(recentFeedback);
    
    // Get network metrics
    const networkData = await kv.getByPrefix('network:');
    const recentNetworkData = networkData.filter((item: any) => item.timestamp >= cutoffTime);
    
    const avgNetworkMetrics = recentNetworkData.length > 0 ? {
      avgSpeed: Math.round(recentNetworkData.reduce((sum: number, item: any) => sum + item.speed, 0) / recentNetworkData.length),
      uptime: Math.round((recentNetworkData.reduce((sum: number, item: any) => sum + item.uptime, 0) / recentNetworkData.length) * 10) / 10,
      callQuality: Math.round(recentNetworkData.reduce((sum: number, item: any) => sum + item.callQuality, 0) / recentNetworkData.length)
    } : {
      avgSpeed: 0,
      uptime: 0,
      callQuality: 0
    };
    
    // Build response
    const dashboardData = {
      metrics: {
        happinessScore: {
          label: 'Overall Happiness',
          value: happinessScore,
          change: Math.round((Math.random() - 0.3) * 10)
        },
        positiveSentiment: {
          label: 'Positive Feedback',
          value: sentimentBreakdown.positive,
          change: Math.round((Math.random() - 0.3) * 10)
        },
        neutralSentiment: {
          label: 'Neutral Feedback',
          value: sentimentBreakdown.neutral,
          change: Math.round((Math.random() - 0.5) * 10)
        },
        negativeSentiment: {
          label: 'Negative Feedback',
          value: sentimentBreakdown.negative,
          change: Math.round((Math.random() - 0.5) * 10)
        },
        responseRate: {
          label: 'Response Rate',
          value: Math.min(100, Math.round((recentFeedback.length / 1000) * 100)),
          change: Math.round((Math.random() - 0.3) * 5)
        },
        issuesResolved: {
          label: 'Issues Resolved',
          value: 88,
          change: 4.2
        }
      },
      liveFeed: recentFeedback.slice(0, 10).map((fb: any, i: number) => ({
        id: `feed-${fb.timestamp}`,
        type: fb.sentiment,
        message: fb.message,
        location: fb.location,
        timestamp: formatTimestamp(fb.timestamp)
      })),
      emotions,
      trendingTopics,
      networkMetrics: avgNetworkMetrics,
      totalFeedback: recentFeedback.length,
      timestamp: Date.now()
    };
    
    return c.json(dashboardData);
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    return c.json({ error: 'Failed to fetch dashboard data', details: String(error) }, 500);
  }
});

// Get live feed (streaming endpoint)
app.get(`${prefix}/live-feed`, async (c) => {
  try {
    const limit = parseInt(c.req.query('limit') || '20');
    
    const allFeedback = await kv.getByPrefix('feedback:');
    const sortedFeedback = allFeedback
      .sort((a: any, b: any) => b.timestamp - a.timestamp)
      .slice(0, limit);
    
    const feed = sortedFeedback.map((fb: any) => ({
      id: `feed-${fb.timestamp}`,
      type: fb.sentiment,
      message: fb.message,
      location: fb.location,
      category: fb.category,
      timestamp: formatTimestamp(fb.timestamp)
    }));
    
    return c.json({ feed, count: feed.length });
  } catch (error) {
    console.error('Error fetching live feed:', error);
    return c.json({ error: 'Failed to fetch live feed', details: String(error) }, 500);
  }
});

// Get sentiment trend data
app.get(`${prefix}/sentiment-trend`, async (c) => {
  try {
    const hours = parseInt(c.req.query('hours') || '24');
    const allFeedback = await kv.getByPrefix('feedback:');
    
    // Group feedback by hour
    const hourlyData: Record<number, FeedbackSubmission[]> = {};
    const now = Date.now();
    
    allFeedback.forEach((fb: any) => {
      const hourKey = Math.floor(fb.timestamp / (60 * 60 * 1000));
      if (!hourlyData[hourKey]) {
        hourlyData[hourKey] = [];
      }
      hourlyData[hourKey].push(fb);
    });
    
    // Generate trend data for last N hours
    const trendData = [];
    for (let i = hours - 1; i >= 0; i--) {
      const hourTimestamp = now - (i * 60 * 60 * 1000);
      const hourKey = Math.floor(hourTimestamp / (60 * 60 * 1000));
      const feedbackInHour = hourlyData[hourKey] || [];
      
      const sentiment = analyzeSentiment(feedbackInHour);
      const happiness = calculateHappinessScore(feedbackInHour);
      
      trendData.push({
        time: new Date(hourTimestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        happiness,
        positive: sentiment.positive,
        neutral: sentiment.neutral,
        negative: sentiment.negative
      });
    }
    
    return c.json({ trend: trendData });
  } catch (error) {
    console.error('Error fetching sentiment trend:', error);
    return c.json({ error: 'Failed to fetch sentiment trend', details: String(error) }, 500);
  }
});

// Webhook endpoint for external integrations (e.g., from surveys, social media)
app.post(`${prefix}/webhook/ingest`, async (c) => {
  try {
    const payload = await c.req.json();
    
    // Transform external data to our format
    const feedback: FeedbackSubmission = {
      sentiment: payload.sentiment || 'neutral',
      emotion: payload.emotion,
      message: payload.message || payload.text || 'No message provided',
      location: payload.location || 'Unknown',
      category: payload.category || 'general',
      rating: payload.rating,
      customerId: payload.customerId,
      metadata: payload.metadata
    };
    
    const timestamp = Date.now();
    const feedbackKey = `feedback:${timestamp}:${Math.random().toString(36).substr(2, 9)}`;
    
    await kv.set(feedbackKey, {
      ...feedback,
      timestamp,
      source: payload.source || 'webhook'
    });
    
    console.log(`Webhook ingested feedback: ${feedbackKey} from source: ${payload.source}`);
    
    return c.json({ success: true, id: feedbackKey });
  } catch (error) {
    console.error('Error processing webhook:', error);
    return c.json({ error: 'Failed to process webhook', details: String(error) }, 500);
  }
});

// Clear old data (cleanup endpoint)
app.delete(`${prefix}/cleanup`, async (c) => {
  try {
    const daysToKeep = parseInt(c.req.query('days') || '7');
    const cutoffTime = Date.now() - (daysToKeep * 24 * 60 * 60 * 1000);
    
    const allFeedback = await kv.getByPrefix('feedback:');
    const oldFeedback = allFeedback.filter((item: any) => item.timestamp < cutoffTime);
    
    // Delete old feedback
    const keysToDelete = oldFeedback.map((fb: any) => {
      const match = Object.keys(fb).find(key => key.startsWith('feedback:'));
      return match || '';
    }).filter(Boolean);
    
    if (keysToDelete.length > 0) {
      await kv.mdel(keysToDelete);
    }
    
    return c.json({ 
      success: true, 
      deleted: keysToDelete.length,
      message: `Deleted ${keysToDelete.length} old records` 
    });
  } catch (error) {
    console.error('Error during cleanup:', error);
    return c.json({ error: 'Failed to cleanup old data', details: String(error) }, 500);
  }
});

// Health check
app.get(`${prefix}/health`, (c) => {
  return c.json({ status: 'healthy', timestamp: Date.now() });
});

// Helper function
function formatTimestamp(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes} min ago`;
  if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  return `${days} day${days > 1 ? 's' : ''} ago`;
}

Deno.serve(app.fetch);