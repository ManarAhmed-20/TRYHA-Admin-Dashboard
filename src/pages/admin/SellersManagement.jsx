import { useEffect, useState } from "react";
import { Store, Users, UserX } from "lucide-react";
import { getSellers, getSellerOverview, blockSeller } from "../../api/sellersApi";
import ManagementPage from "../../components/layout/ManagementPage";
import DataTable from "../../components/common/DataTable";
import SlideOver from "../../components/common/SlideOver";
import StatusBadge from "../../components/common/StatusBadge";
import StatsOverview from "../../components/common/StatsOverview";
import FilterBar from "../../components/common/FilterBar";
import SellerDetail from "../../components/details/SellerDetail";
import TableActionMenu from "../../components/common/TableActionMenu"; 

const SellersManagement = () => {
  const [sellers, setSellers] = useState([]);
  const [stats, setStats] = useState([]);
  const [selectedSeller, setSelectedSeller] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({ status: "", date: "", sort: "" });

  const filterConfig = [
    { label: "All Status", key: "status", options: [{label: "Active", value: "active"}, {label: "Blocked", value: "blocked"}] },
    { label: "All Dates", key: "date", options: [{label: "Newest", value: "newest"}, {label: "Oldest", value: "oldest"}] },
    { label: "Name (A-Z)", key: "sort", options: [{label: "Name (A-Z)", value: "asc"}, {label: "Name (Z-A)", value: "desc"}] }
  ];

  const loadData = async () => {
    try {
      const statsRes = await getSellerOverview();
      setStats([
        { label: "Total Sellers", value: statsRes.data.totalSellers, colorClass: "bg-purple-50 text-purple-700", icon: Store },
        { label: "Active Sellers", value: statsRes.data.activeSellers, colorClass: "bg-green-50 text-green-700", icon: Users },
        { label: "Blocked Sellers", value: statsRes.data.blockedSellers, colorClass: "bg-red-50 text-red-700", icon: UserX }
      ]);
      const sellersRes = await getSellers();
      setSellers(sellersRes.data.items || []);
    } catch (err) {
      console.error("Failed to load data", err);
    }
  };

  useEffect(() => { loadData(); }, []);

  const handleToggleBlock = async (seller) => {
    try {
      await blockSeller({ sellerId: seller.id, isBlocked: seller.isActive });
      loadData();
    } catch (err) {
      alert("Failed to update status");
    }
  };

  const processedData = [...sellers]
    .filter((s) => {
      const matchesSearch = s.storeName?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = filters.status === "" || (filters.status === "active" ? s.isActive : !s.isActive);
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (filters.sort === "asc") return a.storeName.localeCompare(b.storeName);
      if (filters.sort === "desc") return b.storeName.localeCompare(a.storeName);
      if (filters.date === "newest") return new Date(b.createdAt) - new Date(a.createdAt);
      if (filters.date === "oldest") return new Date(a.createdAt) - new Date(b.createdAt);
      return 0;
    });

  const columns = [
    { key: 'storeName', label: 'Seller', render: (row) => (
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-500">
           {row.storeName?.charAt(0)}
        </div>
        <span className="font-medium text-gray-900">{row.storeName}</span>
      </div>
    )},
    { key: 'productsCount', label: 'Products' },
    { key: 'ordersCount', label: 'Orders' },
    { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.isActive ? 'Active' : 'Blocked'} /> },
    { key: 'actions', label: 'Actions', render: (row) => (
      <TableActionMenu 
        isActive={row.isActive}
        onDetails={() => setSelectedSeller(row)}
        onBlock={() => handleToggleBlock(row)}
        onUnblock={() => handleToggleBlock(row)}
      />
    )}
  ];

  return (
    <ManagementPage title="Sellers Management" description="Manage and monitor all registered sellers across your platform.">
      <StatsOverview stats={stats} />
      <FilterBar 
        onSearch={setSearchQuery} 
        onFilterChange={(key, value) => setFilters(prev => ({...prev, [key]: value}))}
        filters={filterConfig}
        searchPlaceholder="Search Sellers..."
      />
      
      <DataTable columns={columns} data={processedData} />
      
      <SlideOver 
        isOpen={!!selectedSeller} 
        onClose={() => setSelectedSeller(null)} 
        title="Seller Details"
      >
        {selectedSeller && <SellerDetail seller={selectedSeller} />}
      </SlideOver>
    </ManagementPage>
  );
};
export default SellersManagement;