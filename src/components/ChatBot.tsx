import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

interface Message {
  id: string;
  text: string;
  sender: "bot" | "user";
  timestamp: Date;
  type?: "text" | "platform-selection" | "issue-input" | "person-input" | "university-selection" | "confirmation";
}

const ChatBot = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null);
  const [issueDetails, setIssueDetails] = useState<string>("");
  const [personInvolved, setPersonInvolved] = useState<string>("");
  const [selectedUniversity, setSelectedUniversity] = useState<string | null>(null);
  const [chatStage, setChatStage] = useState<"greeting" | "platform-selection" | "issue-input" | "person-input" | "university-selection" | "confirmation">("greeting");

  useEffect(() => {
    // Initial greeting message
    const initialMessage: Message = {
      id: "1",
      text: "Hello! I'm JAPV, your cyberbullying reporting assistant. I'm here to help you report cyberbullying incidents. Please select the platform where you encountered cyberbullying:",
      sender: "bot",
      timestamp: new Date(),
      type: "text"
    };
    
    setMessages([initialMessage]);
    
    // Show platform selection after a short delay
    setTimeout(() => {
      setChatStage("platform-selection");
    }, 1000);
  }, []);

  const handlePlatformSelection = (platform: string) => {
    setSelectedPlatform(platform);
    
    // Add user selection message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: platform,
      sender: "user",
      timestamp: new Date(),
      type: "text"
    };
    
    setMessages(prev => [...prev, userMessage]);
    
    // Add bot question about issue
    setTimeout(() => {
      const questionMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: `Thank you for selecting ${platform}. Can you please describe what was the issue you encountered?`,
        sender: "bot",
        timestamp: new Date(),
        type: "text"
      };
      
      setMessages(prev => [...prev, questionMessage]);
      setChatStage("issue-input");
    }, 1000);
  };

  const handleIssueSubmit = (issue: string) => {
    setIssueDetails(issue);
    
    // Add user issue message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: issue,
      sender: "user",
      timestamp: new Date(),
      type: "text"
    };
    
    setMessages(prev => [...prev, userMessage]);
    
    // Add bot question about person
    setTimeout(() => {
      const questionMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "Thank you for providing the details. Can you tell me who was involved in this incident?",
        sender: "bot",
        timestamp: new Date(),
        type: "text"
      };
      
      setMessages(prev => [...prev, questionMessage]);
      setChatStage("person-input");
    }, 1000);
  };

  const handlePersonSubmit = (person: string) => {
    setPersonInvolved(person);
    
    // Add user person message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: person,
      sender: "user",
      timestamp: new Date(),
      type: "text"
    };
    
    setMessages(prev => [...prev, userMessage]);
    
    // Add bot university selection message
    setTimeout(() => {
      const questionMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "Thank you for the information. Please select your university so we can direct your report to the appropriate support team:",
        sender: "bot",
        timestamp: new Date(),
        type: "text"
      };
      
      setMessages(prev => [...prev, questionMessage]);
      setChatStage("university-selection");
    }, 1000);
  };

  const handleUniversitySelection = (university: string, url: string) => {
    setSelectedUniversity(university);
    
    // Add user selection message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: university,
      sender: "user",
      timestamp: new Date(),
      type: "text"
    };
    
    setMessages(prev => [...prev, userMessage]);
    
    // Add final confirmation with redirect
    setTimeout(() => {
      const confirmationMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: `Perfect! Your cyberbullying report has been successfully tagged and documented. You will now be redirected to ${university}'s support portal for further assistance.`,
        sender: "bot",
        timestamp: new Date(),
        type: "confirmation"
      };
      
      setMessages(prev => [...prev, confirmationMessage]);
      setChatStage("confirmation");
      
      // Redirect to university after 3 seconds
      setTimeout(() => {
        window.open(url, '_blank');
      }, 3000);
    }, 1500);
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case "Facebook":
        return "📘";
      case "Instagram":
        return "📷";
      case "YouTube":
        return "📺";
      default:
        return "🌐";
    }
  };

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case "Facebook":
        return "bg-platform-facebook hover:bg-platform-facebook/90";
      case "Instagram":
        return "bg-platform-instagram hover:bg-platform-instagram/90";
      case "YouTube":
        return "bg-platform-youtube hover:bg-platform-youtube/90";
      default:
        return "bg-primary hover:bg-primary/90";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-chat flex items-center justify-center p-4">
      <Card className="w-full max-w-md mx-auto shadow-2xl border-0">
        {/* Header */}
        <div className="bg-gradient-primary p-4 rounded-t-lg">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              🤖
            </div>
            <div>
              <h1 className="text-white font-semibold text-lg">JAPV Assistant</h1>
              <p className="text-white/80 text-sm">Cyberbullying Support</p>
            </div>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="h-96 overflow-y-auto p-4 space-y-3 bg-chat-background">
          {messages.map((message, index) => (
            <div
              key={message.id}
              className={`flex ${message.sender === "bot" ? "justify-start" : "justify-end"} animate-slide-up`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className={`max-w-[80%] p-3 rounded-2xl ${
                  message.sender === "bot"
                    ? "bg-chat-bot text-chat-bot-foreground"
                    : "bg-chat-user text-chat-user-foreground"
                } ${
                  message.sender === "bot" ? "rounded-bl-sm" : "rounded-br-sm"
                }`}
              >
                <p className="text-sm leading-relaxed">{message.text}</p>
                <p className={`text-xs mt-1 ${
                  message.sender === "bot" ? "text-chat-bot-foreground/70" : "text-chat-user-foreground/70"
                }`}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Issue Input */}
        {chatStage === "issue-input" && (
          <div className="p-4 border-t animate-fade-in">
            <p className="text-sm text-muted-foreground mb-3 text-center">
              Describe the cyberbullying issue:
            </p>
            <div className="space-y-3">
              <Input
                placeholder="Please describe what happened..."
                value={issueDetails}
                onChange={(e) => setIssueDetails(e.target.value)}
                className="w-full"
              />
              <Button
                onClick={() => handleIssueSubmit(issueDetails)}
                disabled={!issueDetails.trim()}
                className="w-full bg-primary hover:bg-primary/90"
                size="lg"
              >
                Submit Issue Details
              </Button>
            </div>
          </div>
        )}

        {/* Person Input */}
        {chatStage === "person-input" && (
          <div className="p-4 border-t animate-fade-in">
            <p className="text-sm text-muted-foreground mb-3 text-center">
              Who was involved in this incident?
            </p>
            <div className="space-y-3">
              <Input
                placeholder="Name or description of the person involved..."
                value={personInvolved}
                onChange={(e) => setPersonInvolved(e.target.value)}
                className="w-full"
              />
              <Button
                onClick={() => handlePersonSubmit(personInvolved)}
                disabled={!personInvolved.trim()}
                className="w-full bg-primary hover:bg-primary/90"
                size="lg"
              >
                Submit Person Details
              </Button>
            </div>
          </div>
        )}

        {/* University Selection */}
        {chatStage === "university-selection" && (
          <div className="p-4 border-t animate-fade-in">
            <p className="text-sm text-muted-foreground mb-3 text-center">
              Select your university:
            </p>
            <div className="space-y-2">
              <Button
                onClick={() => handleUniversitySelection("AI University", "https://aipowered8.wordpress.com/")}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium"
                size="lg"
              >
                <span className="mr-2">🎓</span>
                AI University
              </Button>
              <Button
                onClick={() => handleUniversitySelection("Vibe University", "https://vibe-uni-spotlight.lovable.app")}
                className="w-full bg-gradient-to-r from-pink-600 to-orange-600 hover:from-pink-700 hover:to-orange-700 text-white font-medium"
                size="lg"
              >
                <span className="mr-2">✨</span>
                Vibe University
              </Button>
              <Button
                onClick={() => handleUniversitySelection("Infinity University", "https://infinite-university-i94dhtf.gamma.site/")}
                className="w-full bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white font-medium"
                size="lg"
              >
                <span className="mr-2">♾️</span>
                Infinity University
              </Button>
            </div>
          </div>
        )}

        {/* Platform Selection */}
        {chatStage === "platform-selection" && !selectedPlatform && (
          <div className="p-4 border-t animate-fade-in">
            <p className="text-sm text-muted-foreground mb-3 text-center">
              Select the platform:
            </p>
            <div className="space-y-2">
              {["Facebook", "Instagram", "YouTube"].map((platform) => (
                <Button
                  key={platform}
                  onClick={() => handlePlatformSelection(platform)}
                  className={`w-full ${getPlatformColor(platform)} text-white font-medium`}
                  size="lg"
                >
                  <span className="mr-2">{getPlatformIcon(platform)}</span>
                  {platform}
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Confirmation Badge */}
        {chatStage === "confirmation" && selectedPlatform && (
          <div className="p-4 border-t animate-fade-in">
            <div className="flex items-center justify-center">
              <Badge variant="secondary" className="bg-accent text-accent-foreground">
                ✅ Case Tagged as Cyberbullying
              </Badge>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};

export default ChatBot;