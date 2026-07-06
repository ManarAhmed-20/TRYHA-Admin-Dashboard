import { useState, useRef, useEffect } from 'react';
import { MoreVertical } from 'lucide-react';

const TableActionMenu = ({ onDetails, onBlock, onUnblock, isActive }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button onClick={() => setIsOpen(!isOpen)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
        <MoreVertical size={16} className="text-gray-500" />
      </button>
      
      {isOpen && (
        <div className="absolute right-0 mt-2 w-36 bg-white border border-gray-100 rounded-lg shadow-xl z-50 py-1">
          <button onClick={() => { onDetails(); setIsOpen(false); }} className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-50">View Details</button>
          
          {onBlock && (
            isActive ? (
              <button onClick={() => { onBlock(); setIsOpen(false); }} className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50">Block</button>
            ) : (
              <button onClick={() => { onUnblock(); setIsOpen(false); }} className="block w-full text-left px-4 py-2 text-sm text-green-600 hover:bg-green-50">Unblock</button>
            )
          )}
        </div>
      )}
    </div>
  );
};
export default TableActionMenu;