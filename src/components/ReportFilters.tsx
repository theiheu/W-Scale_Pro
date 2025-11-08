import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

export const ReportFilters = () => {
  return (
    <div className="grid md:grid-cols-4 gap-4">
      <div className="space-y-2">
        <Label htmlFor="fromDate">Từ ngày</Label>
        <Input id="fromDate" type="date" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="toDate">Đến ngày</Label>
        <Input id="toDate" type="date" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="vehicle">Biển số xe</Label>
        <Input id="vehicle" placeholder="Nhập biển số" />
      </div>
      <div className="flex items-end">
        <Button className="w-full">
          <Search className="w-4 h-4 mr-2" />
          Tìm kiếm
        </Button>
      </div>
    </div>
  );
};
