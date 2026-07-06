import { useEffect, useState } from "react";
import { getUsers, getUserOverview, blockUser } from "../../api/usersApi";
import ManagementPage from "../../components/layout/ManagementPage";
import DataTable from "../../components/common/DataTable";
import SlideOver from "../../components/common/SlideOver";
import StatusBadge from "../../components/common/StatusBadge";
import StatsOverview from "../../components/common/StatsOverview";
import FilterBar from "../../components/common/FilterBar";
import { Users, UserCheck, UserX, Lock, Unlock } from "lucide-react";
import UserDetail from "../../components/details/UserDetail";
import TableActionMenu from "../../components/common/TableActionMenu";

const UsersManagement = () => {
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({ status: "", date: "", sort: "" });

  const handleToggleBlock = async (user) => {
    try {
      await blockUser({ userId: user.id, isBlocked: user.isActive });
      const res = await getUsers();
      setUsers(res.data.items);
    } catch (err) {
      alert("Failed to update status");
    }
  };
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
      label: "All Dates",
      key: "date",
      options: [
        { label: "Newest", value: "newest" },
        { label: "Oldest", value: "oldest" },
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

  const processedData = [...users]
    .filter((user) => {
      const matchesSearch = user.fullName
        ?.toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesStatus =
        filters.status === "" ||
        (filters.status === "active" ? user.isActive : !user.isActive);
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (filters.sort === "asc") return a.fullName.localeCompare(b.fullName);
      if (filters.sort === "desc") return b.fullName.localeCompare(a.fullName);

      if (filters.date === "newest")
        return new Date(b.createdAt) - new Date(a.createdAt);
      if (filters.date === "oldest")
        return new Date(a.createdAt) - new Date(b.createdAt);

      return 0;
    });

  useEffect(() => {
    getUserOverview().then((res) => {
      setStats([
        {
          label: "Total Users",
          value: res.data.totalUsers,
          colorClass: "bg-purple-50 text-purple-700",
          icon: Users,
        },
        {
          label: "Active Users",
          value: res.data.activeUsers,
          colorClass: "bg-green-50 text-green-700",
          icon: UserCheck,
        },
        {
          label: "Blocked Users",
          value: res.data.blockedUsers,
          colorClass: "bg-red-50 text-red-700",
          icon: UserX,
        },
      ]);
    });
    getUsers().then((res) => setUsers(res.data.items || []));
  }, []);

  const columns = [
    {
      key: "fullName",
      label: "User",
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
            {row.fullName?.charAt(0)}
          </div>
          {row.fullName}
        </div>
      ),
    },
    { key: "email", label: "Email" },
    {
      key: "createdAt",
      label: "Join Date",
      render: (row) => new Date(row.createdAt).toLocaleDateString(),
    },
    {
      key: "status",
      label: "Status",
      render: (row) => (
        <StatusBadge status={row.isActive ? "Active" : "Blocked"} />
      ),
    },
    {
      key: "actions",
      label: "Actions",
      render: (row) => (
        <TableActionMenu
          isActive={row.isActive}
          onDetails={() => setSelectedUser(row)}
          onBlock={() => handleToggleBlock(row)}
          onUnblock={() => handleToggleBlock(row)}
        />
      ),
    },
  ];

  return (
    <ManagementPage
      title="Users Management"
      description="Manage and monitor all registered users."
    >
      <StatsOverview stats={stats} scrollable={true} />

      <FilterBar
        onSearch={setSearchQuery}
        onFilterChange={(key, value) =>
          setFilters((prev) => ({ ...prev, [key]: value }))
        }
        filters={filterConfig}
        searchPlaceholder="Search Users..."
      />

      <DataTable columns={columns} data={processedData} onRowClick={null} />
      <SlideOver
        isOpen={!!selectedUser}
        onClose={() => setSelectedUser(null)}
        title="User Details"
      >
        {selectedUser && <UserDetail user={selectedUser} />}
      </SlideOver>
    </ManagementPage>
  );
};
export default UsersManagement;
