import { Trash2, Upload, AlertTriangle, Info, Loader2, X } from "lucide-react";

const RecommendationModal = ({ isOpen, onClose, step, progressData, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-2xl shadow-xl w-[411px] p-6 text-center animate-in fade-in zoom-in duration-200">
        
        {step === 'confirm_remove' && (
          <div className="space-y-4">
            <div className="mx-auto w-16 h-16 bg-red-50 rounded-full flex items-center justify-center"><Trash2 className="text-red-500" size={32} /></div>
            <h2 className="text-xl font-bold">Remove Products from Model</h2>
            <p className="text-gray-500 text-sm">This will permanently remove all products from the recommendation model. Recommendations may be affected until data is uploaded again.</p>
            <div className="bg-red-50 p-4 rounded-lg text-left text-sm text-red-600 space-y-2 border border-red-100">
              <div className="flex gap-2"><AlertTriangle size={16}/> <span>All indexed products will be deleted.</span></div>
              <div className="flex gap-2"><AlertTriangle size={16}/> <span>You will need to upload products again to restore.</span></div>
            </div>
            <div className="flex gap-3 pt-4">
              <button onClick={onClose} className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50">Cancel</button>
              <button onClick={onConfirm} className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">Remove</button>
            </div>
          </div>
        )}

        {step === 'confirm_upload' && (
          <div className="space-y-4">
            <div className="mx-auto w-16 h-16 bg-purple-50 rounded-full flex items-center justify-center"><Upload className="text-purple-600" size={32} /></div>
            <h2 className="text-xl font-bold">Upload Products to Model</h2>
            <p className="text-gray-500 text-sm">This will Upload all current products to the recommendation model and update the data used for generating recommendations.</p>
            <div className="bg-blue-50 p-4 rounded-lg text-left text-sm text-blue-600 flex gap-2 border border-blue-100">
              <Info size={16} className="shrink-0"/> <span>This process will take several minutes depending on the number of products.</span>
            </div>
            <div className="flex gap-3 pt-4">
              <button onClick={onClose} className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50">Cancel</button>
              <button onClick={onConfirm} className="flex-1 px-4 py-2 bg-[#5D3A82] text-white rounded-lg hover:bg-purple-800">Upload</button>
            </div>
          </div>
        )}

        {step === 'uploading' && (
          <div className="space-y-6">
            <div className="relative mx-auto w-20 h-20">
               <div className="absolute inset-0 flex items-center justify-center font-bold text-lg text-purple-700">{progressData.percent}%</div>
               <svg className="w-full h-full -rotate-90"><circle cx="40" cy="40" r="36" className="stroke-gray-200 fill-none" strokeWidth="8"/><circle cx="40" cy="40" r="36" className="stroke-purple-700 fill-none" strokeWidth="8" strokeDasharray="226" strokeDashoffset={226 - (226 * progressData.percent / 100)}/></svg>
            </div>
            <h2 className="text-xl font-bold">Uploading Products...</h2>
            <p className="text-gray-500 text-sm">Please don't close this window. You can track progress below.</p>
            <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                <div className="bg-[#5D3A82] h-full transition-all" style={{ width: `${progressData.percent}%` }}></div>
            </div>
            <div className="flex justify-between text-sm text-gray-500">
                <span>{progressData.current} of {progressData.total} products</span>
                <span>Estimated time: {progressData.time}</span>
            </div>
            <button onClick={onClose} className="w-full py-2 border rounded-lg hover:bg-gray-50">Cancel</button>
          </div>
        )}
      </div>
    </div>
  );
};
export default RecommendationModal;