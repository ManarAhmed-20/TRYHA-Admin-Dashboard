import StatusBadge from "../common/StatusBadge";

const UserDetail = ({ user }) => {
  if (!user) return null;

  return (
    <div className="space-y-6">
        
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-xl font-bold text-gray-500">
          {user.fullName?.charAt(0)}
        </div>
        <div>
          <h3 className="text-lg font-bold text-gray-900">{user.fullName}</h3>
          <p className="text-gray-500 text-sm">{user.email}</p>
        </div>
      </div>

      <div className="border-y border-gray-100 gap-4 flex flex-col">
      <div className="flex justify-between items-center py-4 ">
        <span className="text-gray-500">STATUS</span>
        <StatusBadge status={user.isActive ? 'Active' : 'Blocked'} />
      </div>
      <div className="flex justify-between items-center -mt-4">
        <span className="text-gray-500">Join Date</span>
        <span className="text-gray-900 font-medium">
          {new Date(user.createdAt).toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'})}
        </span>
      </div>
      </div>

      <div className="space-y-4">
        <h4 className="font-bold text-gray-900">Information</h4>
        <div className="flex justify-between">
            <span className="text-gray-500">Phone</span>
            <span className="text-gray-900">{user.phoneNumber || 'N/A'}</span>
        </div>
        <div className="flex justify-between">
            <span className="text-gray-500">Address</span>
            <span className="text-gray-900">{user.address || 'Cairo , Egypt'}</span>
        </div>
      </div>

      <div className="space-y-4 pt-4 border-t border-gray-100">
        <div className="flex justify-between">
            <span className="text-gray-500">Orders</span>
            <span className="text-gray-900 font-bold">{user.ordersCount || 0}</span>
        </div>
        <div className="flex justify-between">
            <span className="text-gray-500">Total Spent</span>
            <span className="text-gray-900 font-bold">EGP {user.totalSpent || 0}</span>
        </div>
      </div>
    </div>
  );
};

export default UserDetail;