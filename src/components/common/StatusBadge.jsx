const StatusBadge = ({ status }) => {
  const isActive = status === 'Active';
  return (
    <span className={`px-4 py-1.5 rounded-md text-[12px] font-medium inline-block w-[70px] text-center ${
      isActive 
        ? 'bg-[#DCFCE7] text-[#166534]' 
        : 'bg-[#FEE2E2] text-[#991B1B]'
    }`}>
      {status}
    </span>
  );
};

export default StatusBadge;