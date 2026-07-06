import React from 'react';
import StatusBadge from "../common/StatusBadge";

const AdminDetail = ({ admin }) => {
  if (!admin) return null;

  return (
    <div className="space-y-8 p-4">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center text-xl font-bold text-purple-700">
          {admin.fullName?.charAt(0)}
        </div>
        <div>
          <h3 className="text-lg font-bold text-gray-900">{admin.fullName}</h3>
          <p className="text-gray-500 text-sm">{admin.email}</p>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-gray-500 font-medium">STATUS</span>
          <StatusBadge status={admin.isActive ? 'Active' : 'Blocked'} />
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-gray-500 font-medium">Join Date</span>
          <span className="text-gray-900">
             {new Date(admin.joinDate).toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'})}
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-gray-500 font-medium">Password</span>
          <span className="text-gray-900 font-mono">••••••••</span>
        </div>
      </div>
    </div>
  );
};

export default AdminDetail;