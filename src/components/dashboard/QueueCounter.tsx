import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageCircle, Phone, Clock, Timer } from "lucide-react";

interface QueueCounterProps {
  voiceQueue: number;
  chatQueue: number;
  longestWaitVoice: string;
  longestWaitChat: string;
}

export const QueueCounter = ({ 
  voiceQueue, 
  chatQueue, 
  longestWaitVoice, 
  longestWaitChat 
}: QueueCounterProps) => {
  const metrics = [
    {
      title: "Voice Queue",
      value: voiceQueue,
      icon: Phone,
      color: "text-primary",
      bgColor: "bg-primary/10",
      subtitle: "contacts waiting"
    },
    {
      title: "Chat Queue",
      value: chatQueue,
      icon: MessageCircle,
      color: "text-info",
      bgColor: "bg-info/10",
      subtitle: "contacts waiting"
    },
    {
      title: "Longest Wait (Voice)",
      value: longestWaitVoice,
      icon: Clock,
      color: "text-warning",
      bgColor: "bg-warning/10",
      subtitle: "minutes"
    },
    {
      title: "Longest Wait (Chat)",
      value: longestWaitChat,
      icon: Timer,
      color: "text-warning",
      bgColor: "bg-warning/10",
      subtitle: "minutes"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric, index) => {
        const Icon = metric.icon;
        const isHighWait = typeof metric.value === 'string' && 
          parseFloat(metric.value) > 5;
        
        return (
          <Card key={index} className="relative overflow-hidden transition-all duration-300 hover:shadow-lg">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {metric.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${metric.bgColor}`}>
                <Icon className={`h-4 w-4 ${metric.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${isHighWait ? 'text-destructive' : ''}`}>
                {metric.value}
              </div>
              <div className="flex items-center text-xs text-muted-foreground mt-1">
                <div className={`w-2 h-2 rounded-full mr-2 animate-pulse ${
                  isHighWait ? 'bg-destructive' : metric.color.replace('text-', 'bg-')
                }`} />
                {metric.subtitle}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};