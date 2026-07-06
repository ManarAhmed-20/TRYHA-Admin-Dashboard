import React, { useState } from "react";
import { X, Eye, EyeOff } from "lucide-react";

const AddAdminModal = ({ isOpen, onClose, onSave }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  if (!isOpen) return null;

  const handleSubmit = () => {
    onSave({ ...formData, phoneNumber: "01000000000", role: "Admin" });
    setFormData({ fullName: "", email: "", password: "" });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-xl w-full max-w-md shadow-lg relative">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Add New Admin</h2>
          <X size={20} className="cursor-pointer" onClick={onClose} />
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Full Name</label>
            <input
              autoComplete="off" 
              className="w-full px-4 py-2 border rounded-lg"
              placeholder="Enter Full Name"
              onChange={(e) =>
                setFormData({ ...formData, fullName: e.target.value })
              }
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              autoComplete="off" 
              className="w-full px-4 py-2 border rounded-lg"
              placeholder="Enter Email"
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>
          <div className="relative">
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              autoComplete="new-password" 
              className="w-full px-4 py-2 border rounded-lg"
              placeholder="Enter Password"
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
            <button
              type="button" 
              className="absolute right-3 top-9"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <div className="flex gap-4 mt-8">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border rounded-lg"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 px-4 py-2 bg-[#5D3A82] text-white rounded-lg"
          >
            Add Admin
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddAdminModal;
