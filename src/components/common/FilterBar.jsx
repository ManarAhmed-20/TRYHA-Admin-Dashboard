import { Search } from "lucide-react";

const FilterBar = ({ onSearch, onFilterChange, searchPlaceholder, filters }) => (
  <div className="flex flex-wrap gap-3 bg-white p-4 rounded-lg border border-[#E5E7EB] mb-4">
    {/* Search Input */}
    <div className="flex-1 min-w-[250px] relative">
      <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
      <input 
        onChange={(e) => onSearch(e.target.value)}
        type="text" 
        placeholder={searchPlaceholder || "Search..."} 
        className="w-full bg-[#F9FAFA] pl-10 pr-4 py-2 border border-[#E5E7EB] rounded-lg text-sm outline-none focus:border-[#5D3A82] transition-colors" 
      />
    </div>

    {/* Dynamic Selects */}
    {filters.map((filter, i) => (
      <select 
        key={i} 
        onChange={(e) => onFilterChange(filter.key, e.target.value)} 
        className="px-4 py-2 border border-[#E5E7EB] rounded-lg text-sm text-gray-600 bg-white outline-none focus:border-[#5D3A82] cursor-pointer"
      >
        <option value="">{filter.label}</option>
        {filter.options?.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    ))}
  </div>
);
export default FilterBar;