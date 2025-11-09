import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import { Textarea } from "./ui/textarea";
import {
  MessageSquare,
  Send,
  TrendingUp,
  Users,
  Zap,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface SMSMessage {
  id: string;
  from: string;
  message: string;
  timestamp: string;
  sentiment: "positive" | "neutral" | "negative";
  autoResponse?: string;
  customerName?: string;
  customerEmail?: string;
}

interface SMSIntegrationProps {
  onViewCustomer?: (customerId: string) => void;
}

export function SMSIntegration({
  onViewCustomer,
}: SMSIntegrationProps) {
  const [messages, setMessages] = useState<SMSMessage[]>([
    {
      id: "1",
      from: "+1 (555) 234-5678",
      customerName: "Sarah Johnson",
      customerEmail: "sarah.j@email.com",
      message:
        "The new 5G coverage in downtown is amazing! Loving the speed upgrade 🚀",
      timestamp: "2 min ago",
      sentiment: "positive",
      autoResponse:
        "Thanks for the feedback! We're thrilled you're enjoying the 5G experience.",
    },
    {
      id: "2",
      from: "+1 (555) 876-5432",
      customerName: "Michael Chen",
      customerEmail: "mchen@email.com",
      message:
        "Having issues with my bill. Got charged twice this month.",
      timestamp: "5 min ago",
      sentiment: "negative",
      autoResponse:
        "We apologize for the billing issue. A specialist will contact you within 1 hour.",
    },
    {
      id: "3",
      from: "+1 (555) 345-6789",
      customerName: "Emily Rodriguez",
      customerEmail: "emily.r@email.com",
      message: "When is the new iPhone deal starting?",
      timestamp: "8 min ago",
      sentiment: "neutral",
      autoResponse:
        "Our latest iPhone promotion starts next Tuesday! Check your email for details.",
    },
  ]);

  const [stats] = useState({
    totalToday: 1247,
    responseRate: 94,
    avgResponseTime: "2.3 min",
    positiveRate: 68,
  });

  const [replyModalOpen, setReplyModalOpen] = useState(false);
  const [selectedMessage, setSelectedMessage] =
    useState<SMSMessage | null>(null);
  const [replyText, setReplyText] = useState("");

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return "bg-green-500 text-white";
      case "neutral":
        return "bg-gray-500 text-white";
      case "negative":
        return "bg-red-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return "😊";
      case "neutral":
        return "😐";
      case "negative":
        return "😞";
      default:
        return "💬";
    }
  };

  const handleViewCustomer = (messageId: string) => {
    // Generate a mock customer ID and trigger the parent callback
    if (onViewCustomer) {
      onViewCustomer(`customer-${messageId}`);
    }
  };

  const handleManualReply = (message: SMSMessage) => {
    setSelectedMessage(message);
    setReplyText("");
    setReplyModalOpen(true);
  };

  const handleSendReply = () => {
    if (!selectedMessage || !replyText.trim()) return;

    // Update the message with manual reply
    setMessages((prevMessages) =>
      prevMessages.map((msg) =>
        msg.id === selectedMessage.id
          ? { ...msg, autoResponse: replyText }
          : msg,
      ),
    );

    setReplyModalOpen(false);
    setSelectedMessage(null);
    setReplyText("");
  };

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-pink-600" />
              SMS Feedback Integration
            </CardTitle>
            <p className="text-gray-500 mt-1">
              Text "FEEDBACK" to 555-TMOBILE
            </p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-700 rounded-full">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm">Live</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="p-3 bg-blue-50 rounded-lg text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <MessageSquare className="w-4 h-4 text-blue-600" />
              <p className="text-blue-900">
                {stats.totalToday}
              </p>
            </div>
            <p className="text-blue-700 text-xs">
              Messages Today
            </p>
          </div>
          <div className="p-3 bg-green-50 rounded-lg text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <p className="text-green-900">
                {stats.responseRate}%
              </p>
            </div>
            <p className="text-green-700 text-xs">
              Response Rate
            </p>
          </div>
          <div className="p-3 bg-purple-50 rounded-lg text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Zap className="w-4 h-4 text-purple-600" />
              <p className="text-purple-900">
                {stats.avgResponseTime}
              </p>
            </div>
            <p className="text-purple-700 text-xs">
              Avg Response
            </p>
          </div>
          <div className="p-3 bg-pink-50 rounded-lg text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Users className="w-4 h-4 text-pink-600" />
              <p className="text-pink-900">
                {stats.positiveRate}%
              </p>
            </div>
            <p className="text-pink-700 text-xs">Positive</p>
          </div>
        </div>

        {/* Live Messages */}
        <div className="space-y-3">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-gray-900">
              Recent SMS Feedback
            </h4>
            <Badge variant="outline" className="text-xs">
              Auto-classified by AI
            </Badge>
          </div>

          {messages.map((msg, index) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">
                    {getSentimentIcon(msg.sentiment)}
                  </span>
                  <div>
                    <p className="text-sm text-gray-900">
                      {msg.from}
                    </p>
                    <p className="text-xs text-gray-500">
                      {msg.timestamp}
                    </p>
                  </div>
                </div>
                <Badge
                  className={getSentimentColor(msg.sentiment)}
                >
                  {msg.sentiment}
                </Badge>
              </div>

              <p className="text-gray-800 mb-3 p-3 bg-white rounded border border-gray-200">
                "{msg.message}"
              </p>

              {msg.autoResponse && (
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center gap-2 mb-1">
                    <Send className="w-3 h-3 text-blue-600" />
                    <p className="text-xs text-blue-600">
                      Auto-response sent:
                    </p>
                  </div>
                  <p className="text-sm text-blue-900">
                    {msg.autoResponse}
                  </p>
                </div>
              )}

              <div className="flex gap-2 mt-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => handleViewCustomer(msg.id)}
                >
                  View Customer
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => handleManualReply(msg)}
                >
                  Manual Reply
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Integration Info */}
        <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
          <h4 className="text-purple-900 mb-2">
            How SMS Integration Works
          </h4>
          <ul className="space-y-1 text-sm text-purple-700">
            <li>
              • Customers text feedback to short code
              555-TMOBILE
            </li>
            <li>
              • AI instantly classifies sentiment and emotion
            </li>
            <li>
              • Auto-responses sent based on sentiment category
            </li>
            <li>
              • Critical issues escalated to support teams
              immediately
            </li>
            <li>
              • All feedback flows into main dashboard analytics
            </li>
          </ul>
        </div>

        {/* CTA */}
        <div className="mt-4 p-4 bg-pink-600 text-white rounded-lg text-center">
          <p className="mb-2">💬 Try it yourself!</p>
          <p className="text-sm text-pink-100">
            Text "FEEDBACK Happy with my new plan!" to see it
            appear here in real-time
          </p>
          <p className="text-xs text-pink-200 mt-2">
            (Demo mode - connects to live webhook in production)
          </p>
        </div>
      </CardContent>

      {/* Manual Reply Modal */}
      <Dialog
        open={replyModalOpen}
        onOpenChange={setReplyModalOpen}
      >
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-pink-600" />
              Send Manual Reply
            </DialogTitle>
            <DialogDescription>
              Compose and send a manual SMS response to the
              customer
            </DialogDescription>
          </DialogHeader>

          {selectedMessage && (
            <div className="space-y-4">
              {/* Customer Info */}
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="text-sm text-gray-900">
                      {selectedMessage.customerName}
                    </p>
                    <p className="text-xs text-gray-600">
                      {selectedMessage.from}
                    </p>
                  </div>
                  <Badge
                    className={getSentimentColor(
                      selectedMessage.sentiment,
                    )}
                  >
                    {selectedMessage.sentiment}
                  </Badge>
                </div>
                <div className="p-2 bg-white rounded border border-gray-200 mt-2">
                  <p className="text-sm text-gray-800">
                    {selectedMessage.message}
                  </p>
                </div>
              </div>

              {/* Reply Input */}
              <div>
                <label className="text-sm text-gray-700 mb-2 block">
                  Your Reply
                </label>
                <Textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Type your message..."
                  rows={4}
                  className="resize-none"
                />
                <p className="text-xs text-gray-500 mt-1">
                  {replyText.length} / 160 characters
                </p>
              </div>

              {/* Suggested Responses */}
              <div>
                <p className="text-sm text-gray-700 mb-2">
                  Suggested Responses:
                </p>
                <div className="space-y-2">
                  {selectedMessage.sentiment === "positive" && (
                    <>
                      <button
                        onClick={() =>
                          setReplyText(
                            "Thank you for your positive feedback! We're glad you're enjoying our service.",
                          )
                        }
                        className="w-full text-left text-sm px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded transition-colors"
                      >
                        Thank you for your positive feedback!
                        We're glad you're enjoying our service.
                      </button>
                      <button
                        onClick={() =>
                          setReplyText(
                            "We appreciate your support! Feel free to reach out if you need anything.",
                          )
                        }
                        className="w-full text-left text-sm px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded transition-colors"
                      >
                        We appreciate your support! Feel free to
                        reach out if you need anything.
                      </button>
                    </>
                  )}
                  {selectedMessage.sentiment === "negative" && (
                    <>
                      <button
                        onClick={() =>
                          setReplyText(
                            "We sincerely apologize for the inconvenience. A specialist will contact you within the hour to resolve this issue.",
                          )
                        }
                        className="w-full text-left text-sm px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded transition-colors"
                      >
                        We sincerely apologize for the
                        inconvenience. A specialist will contact
                        you within the hour.
                      </button>
                      <button
                        onClick={() =>
                          setReplyText(
                            "Thank you for bringing this to our attention. We're looking into it immediately and will follow up shortly.",
                          )
                        }
                        className="w-full text-left text-sm px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded transition-colors"
                      >
                        Thank you for bringing this to our
                        attention. We're looking into it
                        immediately.
                      </button>
                    </>
                  )}
                  {selectedMessage.sentiment === "neutral" && (
                    <>
                      <button
                        onClick={() =>
                          setReplyText(
                            "Thanks for reaching out! I'll be happy to help you with that. Let me get you the information.",
                          )
                        }
                        className="w-full text-left text-sm px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded transition-colors"
                      >
                        Thanks for reaching out! I'll be happy
                        to help you with that.
                      </button>
                      <button
                        onClick={() =>
                          setReplyText(
                            "Great question! Let me provide you with the details you need.",
                          )
                        }
                        className="w-full text-left text-sm px-3 py-2 bg-gray-50 hover:bg-gray-100 rounded transition-colors"
                      >
                        Great question! Let me provide you with
                        the details you need.
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setReplyModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  className="flex-1 bg-pink-600 hover:bg-pink-700"
                  onClick={handleSendReply}
                  disabled={!replyText.trim()}
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send Reply
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </Card>
  );
}