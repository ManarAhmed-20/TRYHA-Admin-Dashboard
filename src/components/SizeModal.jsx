import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const SizeModal = ({ isOpen, onClose, onSave, initialData }) => {
  const [formData, setFormData] = useState({ sizeName: '', sizeValue: '' });

  useEffect(() => {
    if (initialData) setFormData(initialData);
    else setFormData({ sizeName: '', sizeValue: '' });
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-xl w-full max-w-md shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">{initialData ? 'Edit Size' : 'Add New Size'}</h2>
          <X size={20} className="cursor-pointer" onClick={onClose} />
        </div>
        <div className="space-y-4">
          <input 
            className="w-full px-4 py-2 border rounded-lg"
            placeholder="Size Name"
            value={formData.sizeName}
            onChange={(e) => setFormData({...formData, sizeName: e.target.value})}
          />
          <input 
            className="w-full px-4 py-2 border rounded-lg"
            placeholder="Size Value"
            value={formData.sizeValue}
            onChange={(e) => setFormData({...formData, sizeValue: e.target.value})}
          />
        </div>
        <div className="flex gap-4 mt-8">
          <button onClick={onClose} className="flex-1 px-4 py-2 border rounded-lg">Cancel</button>
          <button onClick={() => onSave(formData)} className="flex-1 px-4 py-2 bg-[#5D3A82] text-white rounded-lg">Save</button>
        </div>
      </div>
    </div>
  );
};
export default SizeModal;