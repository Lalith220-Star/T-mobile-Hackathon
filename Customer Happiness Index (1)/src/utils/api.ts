import { projectId, publicAnonKey } from './supabase/info';

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-fa121015`;

interface FeedbackSubmission {
  sentiment: 'positive' | 'neutral' | 'negative';
  emotion?: 'joy' | 'trust' | 'frustration' | 'disappointment' | 'excitement' | 'concern';
  message: string;
  location: string;
  category: string;
  rating?: number;
  customerId?: string;
  metadata?: Record<string, any>;
}

interface NetworkMetric {
  region: string;
  speed: number;
  uptime: number;
  callQuality: number;
}

export async function uploadAudioFeedback(audioBlob: Blob) {
  try {
    const formData = new FormData();
    formData.append('audio', audioBlob, `feedback-${Date.now()}.webm`);
    
    const response = await fetch(`${API_BASE}/upload-audio`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`
      },
      body: formData
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to upload audio');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error uploading audio:', error);
    throw error;
  }
}

export async function submitFeedback(feedback: FeedbackSubmission) {
  try {
    const response = await fetch(`${API_BASE}/feedback`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicAnonKey}`
      },
      body: JSON.stringify(feedback)
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to submit feedback');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error submitting feedback:', error);
    throw error;
  }
}

export async function submitNetworkMetrics(metrics: NetworkMetric) {
  try {
    const response = await fetch(`${API_BASE}/network-metrics`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicAnonKey}`
      },
      body: JSON.stringify(metrics)
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to submit metrics');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error submitting network metrics:', error);
    throw error;
  }
}

export async function getDashboardData(hours: number = 24) {
  try {
    const response = await fetch(`${API_BASE}/dashboard?hours=${hours}`, {
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`
      }
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to fetch dashboard data');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    throw error;
  }
}

export async function getLiveFeed(limit: number = 20) {
  try {
    const response = await fetch(`${API_BASE}/live-feed?limit=${limit}`, {
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`
      }
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to fetch live feed');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching live feed:', error);
    throw error;
  }
}

export async function getSentimentTrend(hours: number = 24) {
  try {
    const response = await fetch(`${API_BASE}/sentiment-trend?hours=${hours}`, {
      headers: {
        'Authorization': `Bearer ${publicAnonKey}`
      }
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to fetch sentiment trend');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching sentiment trend:', error);
    throw error;
  }
}

export async function sendWebhookData(data: any) {
  try {
    const response = await fetch(`${API_BASE}/webhook/ingest`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicAnonKey}`
      },
      body: JSON.stringify(data)
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to send webhook data');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error sending webhook data:', error);
    throw error;
  }
}