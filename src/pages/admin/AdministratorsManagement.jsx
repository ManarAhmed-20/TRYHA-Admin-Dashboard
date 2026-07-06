import { useEffect, useState } from "react";
import ManagementPage from "../../components/layout/ManagementPage";
import DataTable from "../../components/common/DataTable";
import SlideOver from "../../components/common/SlideOver";
import StatusBadge from "../../components/common/StatusBadge";
import StatsOverview from "../../components/common/StatsOverview";
import FilterBar from "../../components/common/FilterBar";
import { Users, UserCheck, UserX, Plus } from "lucide-react";
import AdminDetail from "../../components/details/AdminDetail";
import AddAdminModal from "../../components/common/AddAdminModal";
import TableActionMenu from "../../components/common/TableActionMenu"; 
import { getAdmins, getAdminOverview, getAdminById, addAdmin } from "../../api/adminsApi";

const AdministratorsManagement = () => {
  const [admins, setAdmins] = useState([]);
  const [stats, setStats] = useState([]);
  const [selectedAdmin, setSelectedAdmin] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({ status: "", sort: "" });

  const filterConfig = [
    {
      label: "All Status",
      key: "status",
      options: [
        { label: "Active", value: "active" },
        { label: "Blocked", value: "blocked" },
      ],
    },
    {
      label: "Name (A-Z)",
      key: "sort",
      options: [
        { label: "Name (A-Z)", value: "asc" },
        { label: "Name (Z-A)", value: "desc" },
      ],
    },
  ];

  const loadData = async () => {
    try {
      const statsRes = await getAdminOverview();
      setStats([
        { label: "Total Admins", value: statsRes.data.data.totalAdmins, colorClass: "bg-purple-50 text-purple-700", icon: Users },
        { label: "Active Admins", value: statsRes.data.data.activeAdmins, colorClass: "bg-green-50 text-green-700", icon: UserCheck },
        // { label: "Blocked Admins", value: statsRes.data.data.inactiveAdmins, colorClass: "bg-red-50 text-red-700", icon: UserX },
      ]);

      const adminsRes = await getAdmins();
      setAdmins(adminsRes.data.data || []);
    } catch (err) {
      console.error("Failed to fetch data", err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const processedData = [...admins]
    .filter((admin) => {
      const matchesSearch = admin.fullName?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = filters.status === "" || (filters.status === "active" ? admin.isActive : !admin.isActive);
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (!a.fullName) return 1;
      if (!b.fullName) return -1;
      if (filters.sort === "asc") return a.fullName.localeCompare(b.fullName);
      if (filters.sort === "desc") return b.fullName.localeCompare(a.fullName);
      return 0;
    });

  const handleAddAdmin = async (adminData) => {
    try {
      await addAdmin(adminData);
      setIsModalOpen(false);
      loadData(); 
    } catch (err) {
      alert("Failed to add admin");
    }
  };

  const handleToggleBlock = async (admin) => {
    try {
      await blockAdmin({ adminId: admin.id, isBlocked: admin.isActive });
      loadData(); 
    } catch (err) {
      alert("Failed to update status");
    }
  };

  const columns = [
    {
      key: "fullName",
      label: "Admin",
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-700 text-xs">
            {row.fullName?.charAt(0).toUpperCase()}
          </div>
          {row.fullName}
        </div>
      ),
    },
    { key: "email", label: "Email" },
    {
      key: "status",
      label: "Status",
      render: (row) => <StatusBadge status={row.isActive ? "Active" : "Blocked"} />,
    },
    {
      key: "actions",
      label: "Actions",
      render: (row) => (
        <TableActionMenu
          isActive={row.isActive}
          onDetails={() => setSelectedAdmin(row)} 
          // onBlock={() => handleToggleBlock(row)}
          // onUnblock={() => handleToggleBlock(row)}
        />
      ),
    },
  ];

  return (
    <ManagementPage
      title="Administrators Management"
      description="Control administrator access, assign roles, and manage permissions with ease."
      actionButton={{
        label: "Add Admin",
        icon: Plus,
        onClick: () => setIsModalOpen(true),
      }}
    >
      <StatsOverview stats={stats} />
      
      <FilterBar
        onSearch={setSearchQuery}
        onFilterChange={(key, value) => setFilters((prev) => ({ ...prev, [key]: value }))}
        filters={filterConfig}
        searchPlaceholder="Search Admins..."
      />

      <DataTable
        columns={columns}
        data={processedData}
      />
      
      <SlideOver
        isOpen={!!selectedAdmin}
        onClose={() => setSelectedAdmin(null)}
        title="Admin Details"
      >
        {selectedAdmin && <AdminDetail admin={selectedAdmin} />}
      </SlideOver>
      
      <AddAdminModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleAddAdmin}
      />
    </ManagementPage>
  );
};

export default AdministratorsManagement;