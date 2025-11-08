import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";

const reportData = [
  { id: "W001", date: "08/11/2025", vehicle: "29C-12345", weightIn: 42500, weightOut: 15600, net: 26900 },
  { id: "W002", date: "08/11/2025", vehicle: "51D-67890", weightIn: 38200, weightOut: 12800, net: 25400 },
  { id: "W003", date: "08/11/2025", vehicle: "30G-11223", weightIn: 45000, weightOut: 18500, net: 26500 },
  { id: "W004", date: "07/11/2025", vehicle: "50F-44556", weightIn: 41000, weightOut: 16200, net: 24800 },
];

export const ReportTable = () => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Mã phiếu</TableHead>
          <TableHead>Ngày</TableHead>
          <TableHead>Biển số</TableHead>
          <TableHead className="text-right">Cân vào (kg)</TableHead>
          <TableHead className="text-right">Cân ra (kg)</TableHead>
          <TableHead className="text-right">Tịnh (kg)</TableHead>
          <TableHead className="text-right">Phiếu</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {reportData.map((record) => (
          <TableRow key={record.id}>
            <TableCell className="font-mono font-medium">{record.id}</TableCell>
            <TableCell>{record.date}</TableCell>
            <TableCell className="font-mono">{record.vehicle}</TableCell>
            <TableCell className="text-right">{record.weightIn.toLocaleString()}</TableCell>
            <TableCell className="text-right">{record.weightOut.toLocaleString()}</TableCell>
            <TableCell className="text-right font-semibold">{record.net.toLocaleString()}</TableCell>
            <TableCell className="text-right">
              <Button size="sm" variant="ghost">
                <FileText className="w-4 h-4" />
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};
