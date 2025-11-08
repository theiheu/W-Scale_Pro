import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ReportFilters } from "@/components/ReportFilters";
import { ReportTable } from "@/components/ReportTable";

const Reports = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Báo cáo</h1>
          <p className="text-muted-foreground mt-1">Xem và xuất báo cáo hoạt động cân</p>
        </div>
        <Button>
          <Download className="w-4 h-4 mr-2" />
          Xuất Excel
        </Button>
      </div>

      <Card className="p-6 shadow-card">
        <Tabs defaultValue="daily" className="space-y-6">
          <TabsList>
            <TabsTrigger value="daily">Theo ngày</TabsTrigger>
            <TabsTrigger value="monthly">Theo tháng</TabsTrigger>
            <TabsTrigger value="vehicle">Theo xe</TabsTrigger>
          </TabsList>

          <ReportFilters />

          <TabsContent value="daily" className="space-y-4">
            <div className="grid md:grid-cols-3 gap-4">
              <Card className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <FileText className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Tổng lượt cân</p>
                    <p className="text-2xl font-bold text-foreground">156</p>
                  </div>
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-success/10 rounded-lg">
                    <FileText className="w-5 h-5 text-success" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Tổng khối lượng</p>
                    <p className="text-2xl font-bold text-foreground">2,847 tấn</p>
                  </div>
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <FileText className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">TB/lượt</p>
                    <p className="text-2xl font-bold text-foreground">18.2 tấn</p>
                  </div>
                </div>
              </Card>
            </div>
            <ReportTable />
          </TabsContent>

          <TabsContent value="monthly">
            <ReportTable />
          </TabsContent>

          <TabsContent value="vehicle">
            <ReportTable />
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
};

export default Reports;
