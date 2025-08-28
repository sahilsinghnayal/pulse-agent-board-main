import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, UserCheck, PhoneIncoming, PhoneOutgoing } from "lucide-react";

interface AgentCounterProps {
  totalAgents: number;
  availableAgents: number;
  inboundCalls: number;
  outboundCalls: number;
}

export const AgentCounter = ({ 
  totalAgents, 
  availableAgents, 
  inboundCalls, 
  outboundCalls 
}: AgentCounterProps) => {
  const metrics = [
    {
      title: "Total Agents",
      value: totalAgents,
      icon: Users,
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      title: "Available Agents",
      value: availableAgents,
      icon: UserCheck,
      color: "text-success",
      bgColor: "bg-success/10"
    },
    {
      title: "Inbound Calls",
      value: inboundCalls,
      icon: PhoneIncoming,
      color: "text-info",
      bgColor: "bg-info/10"
    },
    {
      title: "Outbound Calls",
      value: outboundCalls,
      icon: PhoneOutgoing,
      color: "text-warning",
      bgColor: "bg-warning/10"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric, index) => {
        const Icon = metric.icon;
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
              <div className="text-2xl font-bold">{metric.value}</div>
              <div className="flex items-center text-xs text-muted-foreground mt-1">
                <div className={`w-2 h-2 rounded-full mr-2 ${metric.color.replace('text-', 'bg-')}`} />
                Real-time
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};