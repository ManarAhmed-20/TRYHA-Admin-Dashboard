import StatusBadge from "../common/StatusBadge";

const SellerDetail = ({ seller }) => {
  if (!seller) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-xl font-bold text-gray-500">
          {seller.storeName?.charAt(0)}
        </div>
        <div>
          <h3 className="text-lg font-bold text-gray-900">{seller.storeName}</h3>
          <p className="text-gray-500 text-sm">{seller.email}</p>
        </div>
      </div>

            <div className="border-y border-gray-100 gap-4 flex flex-col">
            <div className="flex justify-between items-center py-4 ">
              <span className="text-gray-500">STATUS</span>
              <StatusBadge status={seller.isActive ? 'Active' : 'Blocked'} />
            </div>
            <div className="flex justify-between items-center -mt-4">
              <span className="text-gray-500">Join Date</span>
              <span className="text-gray-900 font-medium">
                {new Date(seller.createdAt).toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'})}
              </span>
            </div>
            </div>

      <div className="space-y-4">
        <h4 className="font-bold text-gray-900">Seller Information</h4>
        <div className="flex justify-between"><span className="text-gray-500">Phone</span><span className="text-gray-900">{seller.phoneNumber || 'N/A'}</span></div>
        <div className="flex justify-between"><span className="text-gray-500">Address</span><span className="text-gray-900">{seller.address || 'Cairo, Egypt'}</span></div>
      </div>

      <div className="space-y-4 pt-4 border-t border-gray-100">
        <h4 className="font-bold text-gray-900">Store Information</h4>
        <div className="flex justify-between"><span className="text-gray-500">Store Name</span><span className="text-gray-900">{seller.storeName}</span></div>
        <div className="flex justify-between"><span className="text-gray-500">Address</span><span className="text-gray-900">{seller.storeAddress || 'N/A'}</span></div>
      </div>

      <div className="space-y-4 pt-4 border-t border-gray-100">
        <h4 className="font-bold text-gray-900">Statistics</h4>
        <div className="flex justify-between"><span className="text-gray-500">Products</span><span className="text-gray-900 font-bold">{seller.productsCount || 0}</span></div>
        <div className="flex justify-between"><span className="text-gray-500">Orders</span><span className="text-gray-900 font-bold">{seller.ordersCount || 0}</span></div>
      </div>
    </div>
  );
};

export default SellerDetail;