# T-Mobile Customer Happiness Index - Real Data Integration Guide

## 🎯 Overview

This dashboard now supports **real-time data** from multiple sources. You can switch between demo mode and live data mode at any time.

## 🔧 Backend API Endpoints

### Base URL
```
https://{your-project-id}.supabase.co/functions/v1/make-server-fa121015
```

### Available Endpoints

#### 1. Submit Customer Feedback
**POST** `/feedback`

Submit individual customer feedback in real-time.

```json
{
  "sentiment": "positive",  // "positive" | "neutral" | "negative"
  "emotion": "joy",         // optional: "joy" | "trust" | "frustration" | etc.
  "message": "Great service!",
  "location": "New York, NY",
  "category": "support",    // "network" | "billing" | "support" | "general"
  "rating": 5,              // 1-5
  "customerId": "cust_123", // optional
  "metadata": {}            // optional: any additional data
}
```

#### 2. Submit Network Metrics
**POST** `/network-metrics`

Submit network performance data.

```json
{
  "region": "Northeast",
  "speed": 187,      // Mbps
  "uptime": 99.7,    // percentage
  "callQuality": 96  // percentage
}
```

#### 3. Get Dashboard Data
**GET** `/dashboard?hours=24`

Retrieve aggregated dashboard metrics for the last N hours.

#### 4. Get Live Feed
**GET** `/live-feed?limit=20`

Get the most recent customer feedback items.

#### 5. Get Sentiment Trend
**GET** `/sentiment-trend?hours=24`

Get hourly sentiment trends for charting.

#### 6. Webhook Ingestion
**POST** `/webhook/ingest`

Receive data from external sources (surveys, social media, etc.).

```json
{
  "source": "twitter",
  "sentiment": "positive",
  "message": "Love the new 5G speeds!",
  "location": "Los Angeles, CA",
  "category": "network"
}
```

## 📊 Integration Examples

### Example 1: Survey Integration

Connect your customer survey tool (SurveyMonkey, Typeform, etc.) to send responses directly:

```javascript
// When a survey is completed
fetch('https://your-project.supabase.co/functions/v1/make-server-fa121015/webhook/ingest', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer YOUR_PUBLIC_ANON_KEY'
  },
  body: JSON.stringify({
    source: 'nps-survey',
    sentiment: score >= 9 ? 'positive' : score >= 7 ? 'neutral' : 'negative',
    message: feedbackText,
    location: customerLocation,
    category: 'general',
    rating: score,
    customerId: customerId
  })
});
```

### Example 2: Social Media Monitoring

Integrate with Twitter/X API, Facebook, or other social platforms:

```javascript
// Monitor brand mentions
const analyzeTweet = async (tweet) => {
  // Use sentiment analysis API (AWS Comprehend, Google NLP, etc.)
  const sentiment = await analyzeSentiment(tweet.text);
  
  await fetch('https://your-project.supabase.co/functions/v1/make-server-fa121015/webhook/ingest', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer YOUR_PUBLIC_ANON_KEY'
    },
    body: JSON.stringify({
      source: 'twitter',
      sentiment: sentiment.label,
      emotion: sentiment.emotion,
      message: tweet.text,
      location: tweet.user.location,
      category: detectCategory(tweet.text),
      metadata: {
        tweetId: tweet.id,
        followers: tweet.user.followers_count
      }
    })
  });
};
```

### Example 3: Support Ticket Integration

Connect with Zendesk, Freshdesk, or other support systems:

```javascript
// When a support ticket is resolved
const onTicketResolved = async (ticket) => {
  const sentiment = ticket.satisfaction === 'good' ? 'positive' : 
                    ticket.satisfaction === 'okay' ? 'neutral' : 'negative';
  
  await fetch('https://your-project.supabase.co/functions/v1/make-server-fa121015/feedback', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer YOUR_PUBLIC_ANON_KEY'
    },
    body: JSON.stringify({
      sentiment,
      message: ticket.lastComment,
      location: ticket.customer.location,
      category: 'support',
      rating: ticket.satisfactionScore,
      customerId: ticket.customerId,
      metadata: {
        ticketId: ticket.id,
        resolutionTime: ticket.resolutionTimeMinutes
      }
    })
  });
};
```

### Example 4: Network Monitoring

Integrate with your network monitoring tools:

```javascript
// Submit network metrics every 5 minutes
setInterval(async () => {
  const regions = ['Northeast', 'Southeast', 'Midwest', 'Southwest', 'West Coast'];
  
  for (const region of regions) {
    const metrics = await getRegionNetworkMetrics(region);
    
    await fetch('https://your-project.supabase.co/functions/v1/make-server-fa121015/network-metrics', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer YOUR_PUBLIC_ANON_KEY'
      },
      body: JSON.stringify({
        region,
        speed: metrics.avgSpeed,
        uptime: metrics.uptime,
        callQuality: metrics.callQuality
      })
    });
  }
}, 5 * 60 * 1000);
```

## 🤖 AI/ML Enhancement Ideas

### 1. Sentiment Analysis
Use AI to automatically classify sentiment:
- **AWS Comprehend**
- **Google Cloud Natural Language API**
- **Azure Text Analytics**
- **OpenAI GPT-4**

### 2. Topic Extraction
Automatically extract keywords and topics from customer messages.

### 3. Churn Prediction
Build ML models to predict customer churn based on sentiment patterns.

### 4. Anomaly Detection
Detect unusual spikes in negative sentiment or network issues.

## 🔄 Real-Time Updates

The dashboard polls for new data every 5 seconds when in "Real Data" mode. For even more real-time updates, you could:

1. **Set up Supabase Realtime subscriptions** (requires database tables instead of KV store)
2. **Use Server-Sent Events (SSE)** for push-based updates
3. **Implement WebSockets** for bi-directional communication

## 🧹 Data Retention

Use the cleanup endpoint to manage data retention:

```bash
# Delete data older than 7 days
curl -X DELETE "https://your-project.supabase.co/functions/v1/make-server-fa121015/cleanup?days=7" \
  -H "Authorization: Bearer YOUR_PUBLIC_ANON_KEY"
```

## 🔐 Security Notes

- Never expose your `SUPABASE_SERVICE_ROLE_KEY` to the frontend
- The public anon key is safe to use in frontend code
- Consider implementing rate limiting for public endpoints
- Add API key authentication for webhook endpoints in production

## 📈 Scaling Considerations

For production use with high volume:
- Consider migrating from KV store to Postgres tables for better querying
- Implement caching layers (Redis)
- Use batch inserts for high-frequency data
- Set up database indexing for faster queries
- Consider using Supabase Edge Functions with Deno Deploy for global distribution

## 🎨 Customization

You can extend the backend to support:
- Custom metrics and KPIs
- Multi-brand support
- Team/department filtering
- Custom alert rules
- Automated action generation
- Email/Slack notifications

---

**Need help?** The backend is fully functional and ready to receive real data. Start by testing with the feedback form in the app, then integrate your external data sources!
