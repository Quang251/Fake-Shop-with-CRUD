import React, { useState, useEffect } from 'react';
import { Upload, X } from 'lucide-react';

const ProductModal = ({ isOpen, onClose, onSubmit, initialData }) => {
  const [formData, setFormData] = useState({ name: '', price: '', image: '', category: 'Chung' });
  // Thêm biến này để khóa nút Lưu khi đang nén ảnh
  const [isProcessingImg, setIsProcessingImg] = useState(false);

  useEffect(() => {
    if (initialData) setFormData(initialData);
    else setFormData({ name: '', price: '', image: '', category: 'Chung' });
  }, [initialData, isOpen]);

  // --- HÀM XỬ LÝ ẢNH: NÉN SIÊU NHỎ CHO MOCKAPI ---
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsProcessingImg(true); // Bắt đầu nén, hiện chữ "Đang xử lý..."

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        // 1. Tạo một bảng vẽ ảo (canvas)
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        // 2. Quy định kích thước tối đa là 150px (Rất nhỏ, đủ làm thumbnail)
        // MockAPI miễn phí rất yếu, ảnh to hơn sẽ bị lỗi ngay
        const MAX_WIDTH = 150;
        const MAX_HEIGHT = 150;
        let width = img.width;
        let height = img.height;

        // Tính toán tỉ lệ mới để ảnh không bị méo
        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;

        // 3. Vẽ lại ảnh lên canvas với kích thước bé xíu
        ctx.drawImage(img, 0, 0, width, height);

        // 4. Xuất ra chuỗi Base64 với chất lượng thấp (0.5 = 50%)
        // image/jpeg giúp giảm dung lượng tốt hơn png
        const dataUrl = canvas.toDataURL('image/jpeg', 0.5);

        // Kiểm tra độ dài chuỗi (nếu dài quá 50,000 ký tự thì cảnh báo)
        if (dataUrl.length > 50000) {
          console.warn("Ảnh này vẫn hơi nặng so với MockAPI, có thể gây lỗi.");
        }

        setFormData({ ...formData, image: dataUrl });
        setIsProcessingImg(false); // Nén xong, mở khóa nút Lưu
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-lg rounded-lg shadow-xl p-6 relative">
        {/* Nút tắt X */}
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <X size={24} />
        </button>

        <h2 className="text-xl font-bold mb-4 text-gray-800">
          {initialData ? 'Sửa sản phẩm' : 'Thêm sản phẩm mới'}
        </h2>

        <form onSubmit={(e) => { e.preventDefault(); onSubmit(formData); }} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Tên sản phẩm</label>
            <input required className="w-full mt-1 p-2 border rounded focus:ring-2 focus:ring-orange-500 outline-none"
              value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Giá (VNĐ)</label>
              <input required type="number" className="w-full mt-1 p-2 border rounded focus:ring-2 focus:ring-orange-500 outline-none"
                value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Phân loại</label>
              <select className="w-full mt-1 p-2 border rounded" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                <option>Thời trang</option><option>Điện tử</option><option>Gia dụng</option><option>Chung</option>
              </select>
            </div>
          </div>

          {/* --- KHU VỰC CHỌN ẢNH --- */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ảnh sản phẩm</label>
            <div className={`border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-orange-500 transition-colors relative ${isProcessingImg ? 'opacity-50 cursor-wait' : ''}`}>

              {/* Input chọn file (ẩn) */}
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                disabled={isProcessingImg}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />

              {/* Hiển thị */}
              {formData.image ? (
                <div className="relative h-40 w-full">
                  <img src={formData.image} alt="Preview" className="h-full w-full object-contain mx-auto" />
                  <p className="text-xs text-gray-500 mt-2">Bấm vào để thay đổi ảnh khác</p>
                </div>
              ) : (
                <div className="py-4 text-gray-500">
                  {isProcessingImg ? (
                    <p className="text-orange-500 font-medium">Đang nén ảnh...</p>
                  ) : (
                    <>
                      <Upload className="mx-auto mb-2" size={32} />
                      <p>Chọn ảnh từ máy tính</p>
                      <p className="text-xs text-gray-400 mt-1">(Tự động giảm dung lượng)</p>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <button type="button" onClick={onClose} className="px-4 py-2 text-gray-600 bg-gray-100 rounded hover:bg-gray-200">Hủy</button>
            <button
              type="submit"
              disabled={isProcessingImg}
              className={`px-4 py-2 bg-orange-500 text-white rounded font-medium ${isProcessingImg ? 'opacity-50 cursor-not-allowed' : 'hover:bg-orange-600'}`}
            >
              {isProcessingImg ? 'Đang xử lý...' : 'Lưu lại'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductModal;