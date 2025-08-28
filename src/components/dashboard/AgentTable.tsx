import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Agent {
  id: string;
  name: string;
  state: 'Available' | 'Busy' | 'Away' | 'Offline';
  callType: 'Inbound' | 'Outbound' | 'Internal' | '-';
  callDuration: string;
  sessionTime: string;
}

interface AgentTableProps {
  agents: Agent[];
}

const getStateColor = (state: Agent['state']) => {
  switch (state) {
    case 'Available':
      return 'bg-status-available text-success-foreground';
    case 'Busy':
      return 'bg-status-busy text-destructive-foreground';
    case 'Away':
      return 'bg-status-away text-warning-foreground';
    case 'Offline':
      return 'bg-status-offline text-muted-foreground';
    default:
      return 'bg-muted text-muted-foreground';
  }
};

const getCallTypeColor = (callType: Agent['callType']) => {
  switch (callType) {
    case 'Inbound':
      return 'bg-info/10 text-info border-info/20';
    case 'Outbound':
      return 'bg-warning/10 text-warning border-warning/20';
    case 'Internal':
      return 'bg-primary/10 text-primary border-primary/20';
    default:
      return 'bg-muted/10 text-muted-foreground border-muted/20';
  }
};

export const AgentTable = ({ agents }: AgentTableProps) => {
  return (
    <Card className="col-span-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          Agent Status Overview
          <Badge variant="outline" className="ml-auto">
            {agents.length} agents
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Agent Name</TableHead>
                <TableHead>State</TableHead>
                <TableHead>Call Type</TableHead>
                <TableHead>Call Duration</TableHead>
                <TableHead>Session Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {agents.map((agent) => (
                <TableRow key={agent.id} className="hover:bg-muted/50 transition-colors">
                  <TableCell className="font-medium">{agent.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getStateColor(agent.state)}>
                      <div className="w-2 h-2 rounded-full bg-current mr-2" />
                      {agent.state}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getCallTypeColor(agent.callType)}>
                      {agent.callType}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono text-sm">
                    {agent.callDuration}
                  </TableCell>
                  <TableCell className="font-mono text-sm">
                    {agent.sessionTime}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};