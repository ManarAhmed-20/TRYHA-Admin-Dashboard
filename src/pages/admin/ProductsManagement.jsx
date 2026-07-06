import { useEffect, useState } from "react";
import { Package } from "lucide-react";
import { getProducts, getProductOverview, getProductById, clearRecommendationIndex, reindexProducts } from "../../api/productsApi";
import ManagementPage from "../../components/layout/ManagementPage";
import DataTable from "../../components/common/DataTable";
import SlideOver from "../../components/common/SlideOver";
import StatsOverview from "../../components/common/StatsOverview";
import FilterBar from "../../components/common/FilterBar";
import ProductDetail from "../../components/details/ProductDetail";
import TableActionMenu from "../../components/common/TableActionMenu";
import RecommendationModal from "../../components/common/RecommendationModal";

const ProductsManagement = () => {
  const [products, setProducts] = useState([]);
  const [stats, setStats] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [modalStep, setModalStep] = useState(null);
  const [progress, setProgress] = useState({ percent: 0, current: 0, total: 1250, time: "02:15" });
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({ category: "", status: "", seller: "", sort: "" });

  const categories = [...new Set(products.map((p) => p.category))].filter(Boolean);
  const sellers = [...new Set(products.map((p) => p.sellerName))].filter(Boolean);

  const filterConfig = [
    { label: "All Categories", key: "category", options: categories.map(c => ({ label: c, value: c })) },
    { label: "All Status", key: "status", options: [{ label: "Active", value: "Active" }, { label: "Draft", value: "Draft" }, { label: "Low Stock", value: "LowStock" }] },
    { label: "All Sellers", key: "seller", options: sellers.map(s => ({ label: s, value: s })) },
    { label: "Name (A-Z)", key: "sort", options: [{ label: "Name (A-Z)", value: "asc" }, { label: "Name (Z-A)", value: "desc" }] }
  ];

  const processedData = [...products]
    .filter((p) => {
      const matchesSearch = p.productName?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = filters.category === "" || p.category === filters.category;
      const matchesStatus = filters.status === "" || p.productStatus === filters.status;
      const matchesSeller = filters.seller === "" || p.sellerName === filters.seller;
      return matchesSearch && matchesCategory && matchesStatus && matchesSeller;
    })
    .sort((a, b) => {
      if (filters.sort === "asc") return a.productName.localeCompare(b.productName);
      if (filters.sort === "desc") return b.productName.localeCompare(a.productName);
      return 0;
    });

  const handleRowClick = async (product) => {
    setLoading(true);
    try {
      const fullDetails = await getProductById(product.id);
      setSelectedProduct(fullDetails.data.data || fullDetails.data);
    } catch (err) {
      console.error("Failed to fetch product details", err);
    } finally {
      setLoading(false);
    }
  };

  const handleModalConfirm = async () => {
    if (modalStep === 'confirm_remove') {
      await clearRecommendationIndex();
      setModalStep('confirm_upload');
    } else if (modalStep === 'confirm_upload') {
      setModalStep('uploading');
      await reindexProducts();
      setModalStep(null);
    }
  };

  useEffect(() => {
    getProductOverview().then((res) => {
      const data = res.data.data || res.data;
      setStats([
        { label: "Total products", value: data.totalProducts, colorClass: "bg-purple-50 text-purple-700", icon: Package },
        { label: "Men products", value: data.menProducts, colorClass: "bg-green-50 text-green-700", icon: Package },
        { label: "Women products", value: data.womenProducts, colorClass: "bg-blue-50 text-blue-700", icon: Package },
        { label: "Hoodies products", value: data.hoodiesProducts, colorClass: "bg-amber-50 text-amber-700", icon: Package },
      ]);
    });
    getProducts().then((res) => setProducts(res.data.items || []));
  }, []);

  const columns = [
    {
      key: "productName",
      label: "Product",
      render: (row) => (
        <div className="flex items-center gap-3">
          <img src={row.imageUrl} className="w-10 h-10 rounded-lg object-cover" alt="" />
          <span className="font-medium">{row.productName}</span>
        </div>
      ),
    },
    { key: "category", label: "Category" },
    { key: "sellerName", label: "Seller" },
    { key: "price", label: "Price", render: (row) => `${row.price} EGP` },
    { key: "actions", label: "Actions", render: (row) => (
        <TableActionMenu onDetails={() => handleRowClick(row)} />
    )}
  ];

  return (
    <ManagementPage
      title="Products Management"
      description="Manage your inventory and product listings."
    >
      <div className="flex gap-3 justify-end -mt-16 mb-4 relative z-10">
        <button 
          onClick={() => setModalStep('confirm_remove')}
          className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
        >
          Remove Products from Model
        </button>
        <button 
          onClick={() => setModalStep('confirm_upload')}
          className="px-4 py-2 bg-[#5D3A82] text-white rounded-lg hover:bg-[#4a2e68]"
        >
          Upload Products to Model
        </button>
      </div>

      <StatsOverview stats={stats} />
      
      <FilterBar
        searchPlaceholder="Search Products..."
        onSearch={setSearchQuery}
        onFilterChange={(key, value) => setFilters(prev => ({...prev, [key]: value}))}
        filters={filterConfig}
      />
      
      <DataTable columns={columns} data={processedData} />
    
      <SlideOver isOpen={!!selectedProduct} onClose={() => setSelectedProduct(null)} title="Product Details">
        {loading ? (
            <div className="flex justify-center p-10">Loading...</div>
        ) : (
            <ProductDetail data={selectedProduct} />
        )}
      </SlideOver>

      <RecommendationModal 
        isOpen={!!modalStep} 
        onClose={() => setModalStep(null)} 
        step={modalStep} 
        progressData={progress} 
        onConfirm={handleModalConfirm} 
      />
    </ManagementPage>
  );
};
export default ProductsManagement;