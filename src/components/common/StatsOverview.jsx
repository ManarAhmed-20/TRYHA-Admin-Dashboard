const StatsOverview = ({ stats }) => {
  return (
    <div className="mb-4">
      <h2 className="text-lg font-bold text-gray-900 mb-4">
        Performance Overview
      </h2>

      <div className="flex flex-row gap-5 w-full flex-wrap lg:flex-nowrap">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="flex-1 min-w-[220px] bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-start gap-4 transition-all duration-300"
          >
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${stat.colorClass}`}
            >
              <stat.icon size={24} />
            </div>
            <div className="flex flex-col">
              <h3 className="text-3xl font-semibold text-gray-900 mt-1">
                {stat.value.toLocaleString()}
              </h3>
              <span className="text-xs text-gray-500 uppercase tracking-wide">
                {stat.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsOverview;
