import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface Message {
  text: string;
  sender: "bot" | "user";
  timestamp: Date;
}

const message = (sender: Message["sender"], text: string): Message => ({
  sender,
  text,
  timestamp: new Date(),
});

const greeting = () => message(
  "bot",
  "I can help you prepare a cyberbullying report. This draft stays in this chat. Choose the platform where it happened."
);

const ChatBot = () => {
  const [messages, setMessages] = useState<Message[]>(() => [greeting()]);
  const [issueDetails, setIssueDetails] = useState("");
  const [personInvolved, setPersonInvolved] = useState("");
  const [university, setUniversity] = useState<{ name: string; url: string } | null>(null);
  const [chatStage, setChatStage] = useState<"platform-selection" | "issue-input" | "person-input" | "university-selection" | "confirmation">("platform-selection");
  const transcript = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const log = transcript.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages]);

  const addTurn = (answer: string, reply: string) => {
    const turn = [message("user", answer), message("bot", reply)];
    setMessages(previous => [...previous, ...turn]);
  };

  const handlePlatformSelection = (platform: string) => {
    addTurn(platform, `What happened on ${platform}?`);
    setChatStage("issue-input");
  };

  const handleIssueSubmit = (issue: string) => {
    if (!issue.trim()) return;
    addTurn(issue.trim(), "Who was involved in this incident?");
    setChatStage("person-input");
  };

  const handlePersonSubmit = (person: string) => {
    if (!person.trim()) return;
    addTurn(person.trim(), "Choose a university to see its website for next steps.");
    setChatStage("university-selection");
  };

  const handleUniversitySelection = (name: string, url: string) => {
    setUniversity({ name, url });
    addTurn(name, "Your draft is ready to review above. To submit a report, contact your university directly.");
    setChatStage("confirmation");
  };

  const startOver = () => {
    setMessages([greeting()]);
    setIssueDetails("");
    setPersonInvolved("");
    setUniversity(null);
    setChatStage("platform-selection");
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
        <div ref={transcript} role="log" aria-label="Report conversation" className="h-96 overflow-y-auto p-4 space-y-3 bg-chat-background">
          {messages.map((message, index) => (
            <div
              key={index}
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
        {chatStage === "platform-selection" && (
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

        {chatStage === "confirmation" && university && (
          <div className="p-4 border-t space-y-3">
            <p role="status" className="text-sm">Draft ready. Nothing has been submitted.</p>
            <Button asChild className="w-full">
              <a href={university.url} target="_blank" rel="noopener noreferrer">
                Visit {university.name} website
              </a>
            </Button>
            <Button variant="outline" className="w-full" onClick={startOver}>
              Clear draft and start over
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
};

export default ChatBot;