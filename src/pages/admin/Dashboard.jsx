import { useEffect, useState, useRef } from "react";
import { Users, Store, Package, ShoppingCart } from "lucide-react";
import { getDashboardOverview } from "../../api/dashboardApi";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
} from "recharts";

const defaultLineData = [
  { name: "Feb 10", uv: 8200 },
  { name: "Feb 11", uv: 7500 },
  { name: "Feb 12", uv: 9800 },
  { name: "Feb 13", uv: 8800 },
  { name: "Feb 14", uv: 11800 },
  { name: "Feb 15", uv: 11000 },
  { name: "Feb 16", uv: 13500 },
];

const defaultDonutData = [
  { label: "Kids", amount: "EGP 4,500", percent: "45%", value: 45, color: "#4B1D7E" },
  { label: "Women", amount: "EGP 3,500", percent: "30%", value: 30, color: "#7E3BB8" },
  { label: "Men", amount: "EGP 1,300", percent: "15%", value: 15, color: "#B07AD4" },
  { label: "Bags", amount: "EGP 700", percent: "10%", value: 10, color: "#DEC7F0" },
];


const calculateRevenueData = (ordersArray) => {
  if (!ordersArray || ordersArray.length === 0) return defaultLineData;
  const revenueMap = {};
  ordersArray.forEach(order => {
    const dateObj = new Date(order.createdAt);
    const dateKey = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    if (!revenueMap[dateKey]) revenueMap[dateKey] = 0;
    revenueMap[dateKey] += order.totalPrice;
  });
  return Object.keys(revenueMap).map(date => ({ name: date, uv: revenueMap[date] }));
};


const StatCard = ({ title, value, icon: Icon, bgClass, iconClass }) => (
  <div className="group relative overflow-hidden bg-white p-5 rounded-lg border border-[#E5E7EB] flex items-center gap-4 hover:shadow-md hover:border-gray-300 transition-all duration-300 cursor-pointer">
    <div className="absolute -top-6 -right-6 w-16 h-16 bg-[#E5E7EB] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    <div className={`relative z-10 w-[52px] h-[52px] rounded-lg flex items-center justify-center ${bgClass} ${iconClass}`}>
      <Icon size={24} strokeWidth={1.5} />
    </div>
    <div className="relative z-10 flex flex-col">
      <h3 className="text-[22px] font-bold text-[#111827] leading-tight">{value}</h3>
      <p className="text-[13px] text-[#6B7280] mt-0.5">{title}</p>
    </div>
  </div>
);

const DonutCategoryChart = ({ data }) => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const cx = 110, cy = 110, outerR = 95, innerR = 58;
    const gap = 0.03;
    let start = -Math.PI / 2;
    ctx.clearRect(0, 0, 220, 220);
    data.forEach((d) => {
      const sweep = (d.value / 100) * Math.PI * 2 - gap;
      ctx.beginPath();
      ctx.arc(cx, cy, outerR, start, start + sweep);
      ctx.arc(cx, cy, innerR, start + sweep, start, true);
      ctx.closePath();
      ctx.fillStyle = d.color;
      ctx.fill();
      start += sweep + gap;
    });
  }, [data]);

  return (
    <div className="bg-white p-6 rounded-lg border border-[#E5E7EB] flex flex-col">
      <h3 className="text-[16px] font-bold text-[#111827] mb-2">Sales by Category</h3>
      <div className="flex justify-center my-4">
        <canvas ref={canvasRef} width={220} height={220} />
      </div>
      <div className="w-full space-y-3 px-2">
        {data.map((item, index) => (
          <div key={index} className="flex justify-between items-center text-[13px]">
            <div className="flex items-center gap-2.5 w-1/3">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-[#4B5563]">{item.label}</span>
            </div>
            <span className="text-[#111827] w-1/3 text-center">{item.amount}</span>
            <span className="text-[#6B7280] w-1/3 text-right">{item.percent}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const Dashboard = () => {
  const [stats, setStats] = useState({ totalUsers: 0, totalSellers: 0, totalProducts: 0, totalOrders: 0 });
  const [logs, setLogs] = useState([]);
  
  const [revenueChartData] = useState(defaultLineData);
  const [categoryChartData] = useState(defaultDonutData);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const response = await getDashboardOverview();
        if (response && response.succeeded) {
          setStats(response.data);
          setLogs(response.data.logs || []);
        }
      } catch (error) {
        console.error("Using fallback data:", error);
      }
    };
    loadDashboardData();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[22px] font-bold text-[#111827]">Dashboard</h1>
        <p className="text-[#6B7280] text-[14px] mt-1">Welcome back, Admin!</p>
      </div>

      <div>
        <h2 className="text-[16px] font-bold text-[#111827] mb-4">Performance Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <StatCard title="Total Users" value={stats.totalUsers.toLocaleString()} icon={Users} bgClass="bg-[#F4F0F9]" iconClass="text-[#5D3A82]" />
          <StatCard title="Total Sellers" value={stats.totalSellers.toLocaleString()} icon={Store} bgClass="bg-[#E8F8EE]" iconClass="text-[#10B981]" />
          <StatCard title="Total Products" value={stats.totalProducts.toLocaleString()} icon={Package} bgClass="bg-[#EBF4FF]" iconClass="text-[#3B82F6]" />
          <StatCard title="Total Orders" value={stats.totalOrders.toLocaleString()} icon={ShoppingCart} bgClass="bg-[#FFF8ED]" iconClass="text-[#F59E0B]" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white p-6 rounded-lg border border-[#E5E7EB]">
          <h3 className="text-[16px] font-bold text-[#111827] mb-6">Revenue Over Time</h3>
          <div className="h-[343px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueChartData} margin={{ top: 5, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="4 4" stroke="#E5E7EB" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#9CA3AF" }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#9CA3AF" }} dx={-10} ticks={[0, 4000, 8000, 12000, 16000]} />
                <RechartsTooltip cursor={{ stroke: "#F3F4F6", strokeWidth: 2 }} />
                <Line type="monotone" dataKey="uv" stroke="#5D3A82" strokeWidth={2} dot={{ r: 4, fill: "white", stroke: "#5D3A82", strokeWidth: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <DonutCategoryChart data={categoryChartData} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-white p-6 rounded-lg border border-[#E5E7EB]">
          <h3 className="text-[16px] font-bold text-[#111827] mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {logs.map((log, index) => (
              <div key={index} className="p-4 border border-[#E5E7EB] rounded-lg hover:border-[#5D3A82] transition-colors duration-300 cursor-pointer">
                <p className="text-[14px] font-medium text-[#111827]">{log.actionDescribtion}</p>
                <p className="text-[12px] text-[#6B7280] mt-1">{new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg border border-[#E5E7EB]">
          <h3 className="text-[16px] font-bold text-[#111827] mb-4">Quick Actions</h3>
          <div className="space-y-3">
             {["Add Admin", "Manage Users", "Manage Sellers", "Manage Product"].map(action => (
               <button key={action} className="w-full py-2.5 px-4 border border-[#E5E7EB] rounded-lg text-[14px] text-[#374151] hover:border-[#5D3A82] hover:text-[#5D3A82] transition-colors duration-300 text-center font-medium">
                 {action}
               </button>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;