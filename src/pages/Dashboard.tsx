import { Card } from "@/components/ui/card";
import { Scale, TrendingUp, Clock, CheckCircle2 } from "lucide-react";
import { WeighingList } from "@/components/WeighingList";
import { StatsCard } from "@/components/StatsCard";

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Theo dõi hoạt động cân xe tải</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Đang cân"
          value="3"
          icon={Scale}
          trend="+2 từ hôm qua"
          variant="primary"
        />
        <StatsCard
          title="Hoàn thành hôm nay"
          value="47"
          icon={CheckCircle2}
          trend="+12% so với tuần trước"
          variant="success"
        />
        <StatsCard
          title="Tổng khối lượng"
          value="342.5 tấn"
          icon={TrendingUp}
          trend="+8% so với hôm qua"
          variant="accent"
        />
        <StatsCard
          title="Thời gian chờ TB"
          value="4.2 phút"
          icon={Clock}
          trend="-15% so với tuần trước"
          variant="warning"
        />
      </div>

      <Card className="p-6 shadow-card">
        <h2 className="text-xl font-semibold mb-4">Hoạt động cân gần đây</h2>
        <WeighingList />
      </Card>
    </div>
  );
};

export default Dashboard;
