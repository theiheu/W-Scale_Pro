import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface WeighingRecord {
  id: string;
  vehicleNumber: string;
  customerName: string;
  weightIn: number | null;
  weightOut: number | null;
  status: "in" | "out" | "completed";
  timestamp: string;
}

const mockData: WeighingRecord[] = [
  {
    id: "W001",
    vehicleNumber: "29C-12345",
    customerName: "Nguyễn Văn A",
    weightIn: 42500,
    weightOut: null,
    status: "in",
    timestamp: "10:30 AM",
  },
  {
    id: "W002",
    vehicleNumber: "51D-67890",
    customerName: "Trần Thị B",
    weightIn: 38200,
    weightOut: 15600,
    status: "completed",
    timestamp: "10:15 AM",
  },
  {
    id: "W003",
    vehicleNumber: "30G-11223",
    customerName: "Lê Văn C",
    weightIn: 45000,
    weightOut: null,
    status: "in",
    timestamp: "09:45 AM",
  },
];

export const WeighingList = () => {
  const getStatusBadge = (status: string) => {
    const variants = {
      in: { variant: "default" as const, label: "Đang cân vào" },
      out: { variant: "secondary" as const, label: "Đang cân ra" },
      completed: { variant: "outline" as const, label: "Hoàn thành" },
    };
    const config = variants[status as keyof typeof variants];
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  return (
    <div className="space-y-3">
      {mockData.map((record) => (
        <div
          key={record.id}
          className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors gap-3"
        >
          <div className="flex items-start sm:items-center gap-3 sm:gap-4 flex-1 min-w-0">
            <div className="flex-shrink-0">
              <p className="font-mono text-xs text-muted-foreground">{record.id}</p>
              <p className="font-semibold text-sm lg:text-base text-foreground">{record.vehicleNumber}</p>
            </div>
            <div className="min-w-0 flex-1 sm:flex-none">
              <p className="text-xs text-muted-foreground">Khách hàng</p>
              <p className="text-sm font-medium text-foreground truncate">{record.customerName}</p>
            </div>
            <div className="hidden lg:block flex-shrink-0">
              <p className="text-xs text-muted-foreground">Cân vào</p>
              <p className="text-sm font-medium text-foreground whitespace-nowrap">
                {record.weightIn ? `${record.weightIn.toLocaleString()} kg` : "-"}
              </p>
            </div>
            <div className="hidden lg:block flex-shrink-0">
              <p className="text-xs text-muted-foreground">Cân ra</p>
              <p className="text-sm font-medium text-foreground whitespace-nowrap">
                {record.weightOut ? `${record.weightOut.toLocaleString()} kg` : "-"}
              </p>
            </div>
            <div className="hidden sm:block flex-shrink-0">
              <p className="text-xs text-muted-foreground">{record.timestamp}</p>
            </div>
          </div>
          <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-3 flex-shrink-0">
            {getStatusBadge(record.status)}
            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
              <ArrowRight className="w-4 h-4" />
              <span className="sr-only">Xem chi tiết</span>
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
};
