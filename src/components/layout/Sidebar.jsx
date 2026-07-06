import { NavLink, useNavigate } from 'react-router-dom'; 
import { 
  LayoutDashboard, Users, Store, Package, Tags, ShieldCheck, LogOut, ChevronLeft 
} from 'lucide-react';

const Sidebar = ({ isCollapsed, setIsCollapsed }) => {
  const navigate = useNavigate(); 

  const handleLogout = () => {
    localStorage.removeItem('adminToken'); 
    navigate('/login'); 
  };

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { name: 'Users', icon: Users, path: '/users' },
    { name: 'Sellers', icon: Store, path: '/sellers' },
    { name: 'Products', icon: Package, path: '/products' },
    { name: 'Attribute', icon: Tags, path: '/attributes' },
    { name: 'Administrators', icon: ShieldCheck, path: '/administrators' },
  ];

  return (
    <aside 
      className={`bg-white border-r border-[#E5E7EB] flex flex-col h-screen fixed left-0 top-0 transition-all duration-300 z-50 ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="h-20 flex items-center justify-between px-6 border-b border-[#E5E7EB]">
        {!isCollapsed && (
          <img src="/logo.png" alt="Tryha" className="h-12 object-contain" />
        )}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={`p-1.5 rounded-md hover:bg-gray-100 text-gray-500 transition-transform ${isCollapsed ? 'mx-auto rotate-180' : ''}`}
        >
          <ChevronLeft size={18} />
        </button>
      </div>

      <nav className="flex-1 pt-6 px-4 space-y-1 overflow-y-auto overflow-x-hidden">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-[#5D3A82] text-white'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-[#5D3A82]'
              }`
            }
          >
            <item.icon size={20} className="shrink-0" />
            {!isCollapsed && <span className="font-medium text-[15px] ">{item.name}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-[#E5E7EB]">
        <button 
          onClick={handleLogout} 
          className="flex items-center gap-3 px-3 py-2.5 text-gray-500 hover:text-red-500 transition-colors w-full rounded-lg hover:bg-red-50"
        >
          <LogOut size={20} className="shrink-0" />
          {!isCollapsed && <span className="font-medium text-[15px]">Logout</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;