const ManagementPage = ({ title, description, children, actionButton }) => {
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
          <p className="text-gray-500">{description}</p>
        </div>
        
        {actionButton && (
          <button
            onClick={actionButton.onClick}
            className="bg-[#5D3A82] text-white px-6 py-2 rounded-lg flex items-center gap-2 hover:bg-[#4A2D69]"
          >
            {actionButton.icon && <actionButton.icon size={18} />}
            {actionButton.label}
          </button>
        )}
      </div>

      {children}
    </div>
  );
};

export default ManagementPage;