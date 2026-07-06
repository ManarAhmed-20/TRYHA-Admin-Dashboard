import React, { useState, useEffect, useCallback } from "react";
import { Search, Plus } from "lucide-react";
import { apiClient } from "../../api/client";
import AddSizeModal from "../../components/SizeModal"; 

const AttributesManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [attributes, setAttributes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchAttributes = useCallback(async () => {
    try {
      setLoading(true);
      const response = await apiClient.get('/api/AdminManagement/attributes');
      if (response.data?.data?.items) {
        setAttributes(response.data.data.items);
      } else {
        setAttributes([]);
      }
    } catch (error) {
      console.error("Error fetching attributes:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAttributes();
  }, [fetchAttributes]);

  const handleAddSize = async (formData) => {
    try {
      await apiClient.post('/api/AdminManagement/attributes', formData);
      setIsModalOpen(false);
      fetchAttributes(); 
    } catch (error) {
      console.error("Error adding size:", error);
      alert("Failed to add size.");
    }
  };

  const filteredAttributes = attributes.filter((attr) =>
    attr.sizeName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Attributes Management (Sizes)</h1>
        <p className="text-gray-500">Manage and organize product sizes across your platform.</p>
      </div>

      <div className="flex gap-4 mb-6 bg-white p-4 rounded-lg border border-gray-200">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search Size..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg outline-none focus:border-[#5D3A82]"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-[#5D3A82] text-white px-6 py-2 rounded-lg flex items-center gap-2 hover:bg-[#4A2D69]"
        >
          <Plus size={18} /> Add Size
        </button>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-gray-500">Loading attributes...</div>
        ) : (
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="text-xs uppercase bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">Size Name</th>
                <th className="px-6 py-4">Value</th>
                <th className="px-6 py-4">Products Count</th>
              </tr>
            </thead>
            <tbody>
              {filteredAttributes.map((attr, i) => (
                <tr key={attr.id || i} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">{attr.sizeName}</td>
                  <td className="px-6 py-4">{attr.value}</td>
                  <td className="px-6 py-4">{attr.productsCount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <AddSizeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleAddSize}
      />
    </div>
  );
};

export default AttributesManagement;