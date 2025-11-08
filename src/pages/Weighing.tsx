import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Scale, Save } from "lucide-react";
import { SignatureCapture } from "@/components/SignatureCapture";
import { useToast } from "@/hooks/use-toast";

const Weighing = () => {
  const [currentWeight, setCurrentWeight] = useState("42,350");
  const { toast } = useToast();

  const handleSave = () => {
    toast({
      title: "Lưu thành công",
      description: "Đã lưu thông tin cân xe và chữ ký số",
    });
  };

  return (
    <div className="space-y-4 lg:space-y-6">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-foreground">Cân xe</h1>
        <p className="text-sm lg:text-base text-muted-foreground mt-1">Thực hiện cân và ghi nhận thông tin xe</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-4 lg:gap-6">
        <Card className="lg:col-span-1 p-4 lg:p-6 shadow-card bg-gradient-primary">
          <div className="text-center space-y-3 lg:space-y-4">
            <div className="inline-flex p-3 lg:p-4 bg-background/10 rounded-full">
              <Scale className="w-6 h-6 lg:w-8 lg:h-8 text-primary-foreground" />
            </div>
            <div>
              <p className="text-xs lg:text-sm font-medium text-primary-foreground/80">Khối lượng hiện tại</p>
              <p className="text-4xl lg:text-5xl font-bold text-primary-foreground mt-1 lg:mt-2">{currentWeight}</p>
              <p className="text-base lg:text-lg text-primary-foreground/80">kg</p>
            </div>
            <Button variant="secondary" className="w-full h-10 lg:h-11">
              Cập nhật trọng lượng
            </Button>
          </div>
        </Card>

        <Card className="lg:col-span-2 p-4 lg:p-6 shadow-card">
          <Tabs defaultValue="in" className="space-y-4">
            <TabsList className="grid w-full grid-cols-2 h-10 lg:h-11">
              <TabsTrigger value="in" className="text-sm lg:text-base">Cân vào</TabsTrigger>
              <TabsTrigger value="out" className="text-sm lg:text-base">Cân ra</TabsTrigger>
            </TabsList>

            <TabsContent value="in" className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-3 lg:gap-4">
                <div className="space-y-2">
                  <Label htmlFor="vehicleNumber" className="text-sm lg:text-base">Biển số xe</Label>
                  <Input id="vehicleNumber" placeholder="VD: 29C-12345" className="h-10 lg:h-11" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="customerName" className="text-sm lg:text-base">Tên khách hàng</Label>
                  <Input id="customerName" placeholder="Nhập tên khách hàng" className="h-10 lg:h-11" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="customerPhone" className="text-sm lg:text-base">Số điện thoại</Label>
                  <Input id="customerPhone" placeholder="0912345678" type="tel" className="h-10 lg:h-11" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="product" className="text-sm lg:text-base">Loại hàng</Label>
                  <Input id="product" placeholder="VD: Xi măng, cát..." className="h-10 lg:h-11" />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-sm lg:text-base">Chữ ký khách hàng</Label>
                <SignatureCapture />
              </div>

              <div className="flex flex-col sm:flex-row gap-2 pt-2 lg:pt-4">
                <Button onClick={handleSave} className="flex-1 h-10 lg:h-11">
                  <Save className="w-4 h-4 mr-2" />
                  Lưu thông tin
                </Button>
                <Button variant="outline" className="sm:w-auto h-10 lg:h-11">In phiếu</Button>
              </div>
            </TabsContent>

            <TabsContent value="out" className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-3 lg:gap-4">
                <div className="space-y-2">
                  <Label htmlFor="ticketNumber" className="text-sm lg:text-base">Mã phiếu cân</Label>
                  <Input id="ticketNumber" placeholder="VD: W001" className="h-10 lg:h-11" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weightOut" className="text-sm lg:text-base">Cân ra (kg)</Label>
                  <Input id="weightOut" value={currentWeight} readOnly className="h-10 lg:h-11" />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="notes" className="text-sm lg:text-base">Ghi chú</Label>
                  <Input id="notes" placeholder="Nhập ghi chú nếu có" className="h-10 lg:h-11" />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-sm lg:text-base">Chữ ký xác nhận</Label>
                <SignatureCapture />
              </div>

              <div className="flex flex-col sm:flex-row gap-2 pt-2 lg:pt-4">
                <Button onClick={handleSave} className="flex-1 h-10 lg:h-11">
                  <Save className="w-4 h-4 mr-2" />
                  Hoàn thành cân
                </Button>
                <Button variant="outline" className="sm:w-auto h-10 lg:h-11">In phiếu</Button>
              </div>
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </div>
  );
};

export default Weighing;
