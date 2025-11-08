import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, Trash2 } from "lucide-react";

const vehicles = [
  { id: 1, plate: "29C-12345", customer: "Nguyễn Văn A", phone: "0912345678", type: "Container", status: "active" },
  { id: 2, plate: "51D-67890", customer: "Trần Thị B", phone: "0923456789", type: "Ben", status: "active" },
  { id: 3, plate: "30G-11223", customer: "Lê Văn C", phone: "0934567890", type: "Thùng kín", status: "inactive" },
  { id: 4, plate: "50F-44556", customer: "Phạm Thị D", phone: "0945678901", type: "Container", status: "active" },
];

export const VehicleTable = () => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="whitespace-nowrap">Biển số</TableHead>
          <TableHead className="whitespace-nowrap">Khách hàng</TableHead>
          <TableHead className="hidden sm:table-cell whitespace-nowrap">Điện thoại</TableHead>
          <TableHead className="hidden md:table-cell whitespace-nowrap">Loại xe</TableHead>
          <TableHead className="hidden lg:table-cell whitespace-nowrap">Trạng thái</TableHead>
          <TableHead className="text-right whitespace-nowrap">Thao tác</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {vehicles.map((vehicle) => (
          <TableRow key={vehicle.id}>
            <TableCell className="font-mono font-medium text-sm lg:text-base">{vehicle.plate}</TableCell>
            <TableCell className="text-sm lg:text-base">{vehicle.customer}</TableCell>
            <TableCell className="hidden sm:table-cell text-sm lg:text-base">{vehicle.phone}</TableCell>
            <TableCell className="hidden md:table-cell text-sm lg:text-base">{vehicle.type}</TableCell>
            <TableCell className="hidden lg:table-cell">
              <Badge variant={vehicle.status === "active" ? "default" : "secondary"}>
                {vehicle.status === "active" ? "Hoạt động" : "Không hoạt động"}
              </Badge>
            </TableCell>
            <TableCell className="text-right">
              <div className="flex justify-end gap-1 lg:gap-2">
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                  <Edit className="w-4 h-4" />
                  <span className="sr-only">Chỉnh sửa</span>
                </Button>
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                  <Trash2 className="w-4 h-4" />
                  <span className="sr-only">Xóa</span>
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};
