// import { MoreVertical } from "lucide-react";

const DataTable = ({ columns, data, onRowClick }) => {
  return (
    <div className="bg-white rounded-lg border border-[#E5E7EB] overflow-hidden">
      <table className="w-full text-sm text-left">
        {/* Header background adjusted to match the light grey in image_35d0be.jpg */}
        <thead className="text-[#6B7280] border-b border-[#E5E7EB] bg-[#F9FAFB]">
          <tr>
            {columns.map((col) => (
              <th key={col.key} className="px-6 py-4 font-medium text-xs uppercase tracking-wider">
                {col.label}
              </th>
            ))}
            {/* Adding "Actions" header column as seen in image_35d0be.jpg */}
            {/* <th className="px-6 py-4 font-medium text-xs uppercase tracking-wider text-right">
              Actions
            </th> */}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E5E7EB]">
          {data.map((row, i) => (
            <tr 
              key={i} 
              className="hover:bg-gray-50 cursor-pointer transition-colors" 
              onClick={() => onRowClick && onRowClick(row)}
            >
              {columns.map((col) => (
                <td key={col.key} className="px-6 py-4 text-gray-700">
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
              {/* Actions column with centered/right icon alignment
              <td className="px-6 py-4 text-right">
                <button className="text-gray-500 hover:text-gray-800">
                  <MoreVertical size={20} />
                </button>
              </td> */}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;