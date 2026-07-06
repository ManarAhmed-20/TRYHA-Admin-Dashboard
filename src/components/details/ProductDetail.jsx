import React, { useState, useEffect } from 'react';
import { Star } from 'lucide-react';

const ProductDetail = ({ data }) => {
  if (!data) return null;

  const [selectedImage, setSelectedImage] = useState(data.productImages?.[0]?.images);

  useEffect(() => {
    setSelectedImage(data.productImages?.[0]?.images);
  }, [data]);

  return (
    <div className="relative w-full bg-white h-full overflow-y-auto scrollbar-hide">
      <div className="p-6 flex flex-col gap-6">
        
        <div className="flex flex-col gap-4">
          
          <img 
            src={selectedImage} 
            className="w-full h-[368px] rounded-lg object-cover shadow-sm" 
            alt="Main Product" 
          />

          {data.productImages?.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
              {data.productImages?.map((imgObj, i) => (
                <img 
                  key={i} 
                  src={imgObj.images} 
                  onClick={() => setSelectedImage(imgObj.images)}
                  className={`w-20 h-20 flex-shrink-0 rounded-lg object-cover border-2 cursor-pointer transition-all
                    ${selectedImage === imgObj.images ? 'border-[#5D3A82]' : 'border-[#E5E5E5]'}`} 
                  alt="" 
                />
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-base font-bold text-[#1A1515]">{data.name}</h2>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="text-sm text-[#666666]">4.5</span>
              <div className="flex text-[#EAB308]"><Star size={16} fill="currentColor" /></div>
            </div>
            <span className={`px-3 py-1 rounded-lg text-sm font-medium border ${data.isActive ? 'bg-[#DCFCE7] text-[#166534] border-[#BBF7D0]' : 'bg-red-50 text-red-600 border-red-200'}`}>
              {data.isActive ? 'Active' : 'Inactive'}
            </span>
          </div>
        </div>

        <div className="border-t border-[#E5E5E5]" />

        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-sm"><span className="text-[#666666]">Price</span><span className="text-[#666666] font-medium">{data.price} EGP</span></div>
          <div className="flex justify-between text-sm"><span className="text-[#666666]">Stock</span><span className="text-[#666666] font-medium">{data.stockQuantity}</span></div>
        </div>

        <div className="border-t border-[#E5E5E5]" />

        <div className="flex flex-col gap-3">
          <h3 className="font-medium text-sm text-[#1A1515]">Product Details</h3>
          <div className="flex justify-between text-sm"><span className="text-[#666666]">Category</span><span className="text-[#666666] font-medium">{data.categoryName}</span></div>
          <div className="flex justify-between text-sm"><span className="text-[#666666]">Status</span><span className="text-[#666666] font-medium">{data.productStatus}</span></div>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-[#666666]">Available Colors</span>
          <div className="flex gap-2">
            {data.colors?.map((c, i) => <div key={i} className="w-6 h-6 rounded-full border border-gray-200" style={{backgroundColor: c}} />)}
          </div>
        </div>

        <div className="flex justify-between text-sm">
          <span className="text-[#666666]">Available Sizes</span>
          <div className="flex gap-2">
            {data.productSizes?.map((s, i) => <div key={i} className="px-2 py-0.5 border border-[#E5E5E5] rounded text-[#666666]">{s.sizeName}</div>)}
          </div>
        </div>

        <div className="border-t border-[#E5E5E5]" />

        <div className="flex flex-col gap-2">
          <h3 className="font-medium text-sm text-[#1A1515]">Description</h3>
          <p className="text-sm text-[#666666] leading-5">{data.description}</p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;