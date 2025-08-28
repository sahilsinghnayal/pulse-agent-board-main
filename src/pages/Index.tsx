import { useState, useEffect } from "react";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { AgentCounter } from "@/components/dashboard/AgentCounter";
import { QueueCounter } from "@/components/dashboard/QueueCounter";
import { AgentTable } from "@/components/dashboard/AgentTable";

// Mock data that updates periodically to simulate real-time
const generateMockData = () => ({
  agentCounter: {
    totalAgents: 45,
    availableAgents: Math.floor(Math.random() * 20) + 15,
    inboundCalls: Math.floor(Math.random() * 15) + 5,
    outboundCalls: Math.floor(Math.random() * 12) + 3,
  },
  queueCounter: {
    voiceQueue: Math.floor(Math.random() * 10) + 2,
    chatQueue: Math.floor(Math.random() * 8) + 1,
    longestWaitVoice: (Math.random() * 8 + 1).toFixed(1),
    longestWaitChat: (Math.random() * 6 + 0.5).toFixed(1),
  },
  agents: [
    {
      id: "1",
      name: "Sarah Johnson",
      state: Math.random() > 0.3 ? "Busy" : "Available",
      callType: Math.random() > 0.5 ? "Inbound" : "Outbound",
      callDuration: `${Math.floor(Math.random() * 45)}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
      sessionTime: `${Math.floor(Math.random() * 8) + 1}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`
    },
    {
      id: "2",
      name: "Michael Chen",
      state: "Available",
      callType: "-",
      callDuration: "00:00",
      sessionTime: `${Math.floor(Math.random() * 8) + 1}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`
    },
    {
      id: "3",
      name: "Emily Rodriguez",
      state: "Busy",
      callType: "Inbound",
      callDuration: `${Math.floor(Math.random() * 30) + 5}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
      sessionTime: `${Math.floor(Math.random() * 8) + 1}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`
    },
    {
      id: "4",
      name: "David Wilson",
      state: "Away",
      callType: "-",
      callDuration: "00:00",
      sessionTime: `${Math.floor(Math.random() * 8) + 1}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`
    },
    {
      id: "5",
      name: "Lisa Thompson",
      state: "Busy",
      callType: "Outbound",
      callDuration: `${Math.floor(Math.random() * 25) + 10}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
      sessionTime: `${Math.floor(Math.random() * 8) + 1}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`
    },
    {
      id: "6",
      name: "James Anderson",
      state: "Available",
      callType: "-",
      callDuration: "00:00",
      sessionTime: `${Math.floor(Math.random() * 8) + 1}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`
    },
    {
      id: "7",
      name: "Maria Garcia",
      state: "Busy",
      callType: "Internal",
      callDuration: `${Math.floor(Math.random() * 15) + 2}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
      sessionTime: `${Math.floor(Math.random() * 8) + 1}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`
    },
    {
      id: "8",
      name: "Robert Taylor",
      state: "Offline",
      callType: "-",
      callDuration: "00:00",
      sessionTime: "00:00:00"
    }
  ].map(agent => ({
    ...agent,
    state: agent.state === "Offline" ? "Offline" : 
           Math.random() > 0.7 ? "Available" : 
           Math.random() > 0.5 ? "Busy" : 
           Math.random() > 0.8 ? "Away" : agent.state
  })) as any
});

const Index = () => {
  const [data, setData] = useState(generateMockData());
  const [lastUpdated, setLastUpdated] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const interval = setInterval(() => {
      setData(generateMockData());
      setLastUpdated(new Date().toLocaleTimeString());
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    setData(generateMockData());
    setLastUpdated(new Date().toLocaleTimeString());
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <DashboardHeader 
          lastUpdated={lastUpdated}
          onRefresh={handleRefresh}
        />
        
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold mb-4">Agent Metrics</h2>
            <AgentCounter {...data.agentCounter} />
          </div>
          
          <div>
            <h2 className="text-xl font-semibold mb-4">Queue Status</h2>
            <QueueCounter {...data.queueCounter} />
          </div>
          
          <div>
            <h2 className="text-xl font-semibold mb-4">Agent Details</h2>
            <AgentTable agents={data.agents} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
