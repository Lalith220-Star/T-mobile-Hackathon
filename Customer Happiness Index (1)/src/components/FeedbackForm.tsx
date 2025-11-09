import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { MessageSquarePlus, Loader2, Send, User, Phone, Mail, MapPin } from 'lucide-react';
import { VoiceRecorder } from './VoiceRecorder';
import { submitFeedback, uploadAudioFeedback } from '../utils/api';
import { toast } from 'sonner@2.0.3';
import { Badge } from './ui/badge';

export function FeedbackForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [formData, setFormData] = useState({
    customerName: '',
    customerId: '',
    contactChannel: 'phone' as 'phone' | 'in-store' | 'chat' | 'email',
    sentiment: 'neutral' as 'positive' | 'neutral' | 'negative',
    emotion: '',
    message: '',
    location: '',
    category: 'general',
    rating: 3,
    employeeNotes: ''
  });

  const handleRecordingComplete = (blob: Blob) => {
    setAudioBlob(blob);
  };

  const handleRecordingDelete = () => {
    setAudioBlob(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      let audioUrl = undefined;
      
      // Upload audio if exists
      if (audioBlob) {
        const uploadResult = await uploadAudioFeedback(audioBlob);
        audioUrl = uploadResult.url;
      }

      await submitFeedback({
        customerName: formData.customerName,
        customerId: formData.customerId,
        contactChannel: formData.contactChannel,
        sentiment: formData.sentiment,
        emotion: formData.emotion as any,
        message: formData.message,
        location: formData.location,
        category: formData.category,
        rating: formData.rating,
        metadata: audioUrl ? { audioUrl } : undefined,
        employeeNotes: formData.employeeNotes
      });

      toast.success(audioUrl 
        ? 'Feedback with voice message submitted successfully!' 
        : 'Feedback submitted successfully!'
      );
      
      // Reset form
      setFormData({
        customerName: '',
        customerId: '',
        contactChannel: 'phone',
        sentiment: 'neutral',
        emotion: '',
        message: '',
        location: '',
        category: 'general',
        rating: 3,
        employeeNotes: ''
      });
      setAudioBlob(null);
    } catch (error) {
      toast.error('Failed to submit feedback. Please try again.');
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <MessageSquarePlus className="w-5 h-5 text-pink-600" />
              Log Customer Feedback
            </CardTitle>
            <p className="text-gray-500 text-sm mt-1">For T-Mobile employees to record customer interactions</p>
          </div>
          <Badge className="bg-blue-100 text-blue-700 border-blue-200">Employee Tool</Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Employee Information Banner */}
          <div className="p-3 bg-pink-50 rounded-lg border border-pink-200">
            <p className="text-pink-900 text-sm">
              📝 <strong>Employee Instructions:</strong> Use this form to log customer feedback you receive via phone, in-store, chat, or email. This helps us track real-time sentiment.
            </p>
          </div>

          {/* Customer Information Section */}
          <div className="space-y-3">
            <h3 className="text-gray-700 flex items-center gap-2">
              <User className="w-4 h-4" />
              Customer Information
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="customerName" className="text-sm">Customer Name (Optional)</Label>
                <Input
                  id="customerName"
                  value={formData.customerName}
                  onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                  placeholder="John Doe"
                  className="mt-1.5"
                />
              </div>

              <div>
                <Label htmlFor="customerId" className="text-sm">Customer ID (Optional)</Label>
                <Input
                  id="customerId"
                  value={formData.customerId}
                  onChange={(e) => setFormData({ ...formData, customerId: e.target.value })}
                  placeholder="TMO-12345"
                  className="mt-1.5"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="contactChannel" className="text-sm">Contact Channel</Label>
              <Select 
                value={formData.contactChannel} 
                onValueChange={(value) => setFormData({ ...formData, contactChannel: value as any })}
              >
                <SelectTrigger className="mt-1.5">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="phone">📞 Phone Call</SelectItem>
                  <SelectItem value="in-store">🏪 In-Store Visit</SelectItem>
                  <SelectItem value="chat">💬 Live Chat</SelectItem>
                  <SelectItem value="email">📧 Email</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Feedback Details Section */}
          <div className="space-y-3 pt-2 border-t">
            <h3 className="text-gray-700 flex items-center gap-2">
              <MessageSquarePlus className="w-4 h-4" />
              Feedback Details
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="sentiment" className="text-sm">Customer Sentiment</Label>
                <Select 
                  value={formData.sentiment} 
                  onValueChange={(value) => setFormData({ ...formData, sentiment: value as any })}
                >
                  <SelectTrigger className="mt-1.5">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="positive">😊 Positive</SelectItem>
                    <SelectItem value="neutral">😐 Neutral</SelectItem>
                    <SelectItem value="negative">😞 Negative</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="category" className="text-sm">Issue Category</Label>
                <Select 
                  value={formData.category} 
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger className="mt-1.5">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="network">📡 Network</SelectItem>
                    <SelectItem value="billing">💳 Billing</SelectItem>
                    <SelectItem value="support">🎧 Support</SelectItem>
                    <SelectItem value="general">📋 General</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="location" className="text-sm">Customer Location</Label>
              <Select 
                value={formData.location} 
                onValueChange={(value) => setFormData({ ...formData, location: value })}
              >
                <SelectTrigger className="mt-1.5">
                  <SelectValue placeholder="Select location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="New York, NY">New York, NY</SelectItem>
                  <SelectItem value="Los Angeles, CA">Los Angeles, CA</SelectItem>
                  <SelectItem value="Chicago, IL">Chicago, IL</SelectItem>
                  <SelectItem value="Houston, TX">Houston, TX</SelectItem>
                  <SelectItem value="Phoenix, AZ">Phoenix, AZ</SelectItem>
                  <SelectItem value="Seattle, WA">Seattle, WA</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="rating" className="text-sm">Customer Satisfaction Rating</Label>
              <div className="flex gap-1 mt-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setFormData({ ...formData, rating: star })}
                    className={`text-xl ${star <= formData.rating ? 'text-yellow-500' : 'text-gray-300'} transition-colors`}
                  >
                    ★
                  </button>
                ))}
                <span className="ml-2 text-gray-600 text-sm">({formData.rating}/5)</span>
              </div>
            </div>

            <div>
              <Label htmlFor="message" className="text-sm">Customer's Feedback</Label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="What did the customer say? Summarize their feedback..."
                rows={4}
                className="mt-1.5 resize-none"
                required
              />
            </div>

            <div>
              <Label htmlFor="employeeNotes" className="text-sm">Your Notes (Internal)</Label>
              <Textarea
                id="employeeNotes"
                value={formData.employeeNotes}
                onChange={(e) => setFormData({ ...formData, employeeNotes: e.target.value })}
                placeholder="Add any internal notes, context, or actions taken..."
                rows={2}
                className="mt-1.5 resize-none"
              />
            </div>

            {/* Voice Recording Section */}
            <div>
              <Label className="text-sm mb-2 block">Customer Voice Recording (Optional)</Label>
              <p className="text-xs text-gray-500 mb-2">Record customer's voice feedback if you have their permission</p>
              <VoiceRecorder 
                onRecordingComplete={handleRecordingComplete}
                onRecordingDelete={handleRecordingDelete}
                disabled={isSubmitting}
              />
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Log Customer Feedback
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}