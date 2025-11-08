import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";
import { VehicleTable } from "@/components/VehicleTable";

const Vehicles = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Quản lý xe</h1>
          <p className="text-sm lg:text-base text-muted-foreground mt-1">Danh sách phương tiện và thông tin khách hàng</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Thêm xe mới
        </Button>
      </div>

      <Card className="p-6 shadow-card">
        <div className="flex gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input placeholder="Tìm kiếm theo biển số, khách hàng..." className="pl-10" />
          </div>
          <Button variant="outline">Lọc</Button>
        </div>
        <VehicleTable />
      </Card>
    </div>
  );
};

export default Vehicles;
