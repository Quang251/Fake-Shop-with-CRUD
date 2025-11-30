import React, { useState, useEffect } from 'react';
import { ShoppingCart, Package, LogOut, ShieldCheck, User, Plus } from 'lucide-react';

// LƯU Ý: Không cần import auth từ firebase nữa vì MockAPI không cần đăng nhập
import { api } from './services/api';
import ProductCard from './components/ProductCard';
import CommandLogin from './components/CommandLogin';
import ProductModal from './components/ProductModal';

export default function App() {
  const [session, setSession] = useState({ loggedIn: false, role: null });
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Biến này để hiển thị màn hình loading lúc đầu
  const [isLoading, setIsLoading] = useState(true);

  // --- HÀM MỚI: Gọi API lấy danh sách mới nhất ---
  // --- HÀM MỚI (Đã nâng cấp an toàn) ---
  const loadProducts = () => {
    setIsLoading(true);
    api.subscribeProducts((data) => {
      console.log("Dữ liệu API trả về:", data); // Dòng này giúp bạn soi lỗi trong F12 Console
      
      // Chỉ lưu nếu nó là danh sách thật (Array)
      if (Array.isArray(data)) {
        setProducts(data);
      } else {
        console.warn("API bị lỗi, đang dùng danh sách rỗng");
        setProducts([]); // Cứu nguy bằng danh sách rỗng để không bị sập
      }
      setIsLoading(false);
    });
  };

  // 1. useEffect: Chạy 1 lần duy nhất khi vào web
  useEffect(() => {
    loadProducts(); // Gọi API lấy dữ liệu ngay lập tức
  }, []);

  // 2. Logic xử lý Login (Giữ nguyên giả lập)
  const handleLogin = (role) => {
    setSession({ loggedIn: true, role });
  };

  const handleLogout = () => {
    setSession({ loggedIn: false, role: null });
    setCart([]);
  };

  // 3. Logic xử lý Sản phẩm (SỬA ĐỔI CHO MOCK API)
  const handleSaveProduct = async (data) => {
    try {
      if (editingProduct) {
        await api.updateProduct(editingProduct.id, data); // Gửi lệnh sửa lên Server
      } else {
        await api.createProduct(data); // Gửi lệnh thêm lên Server
      }

      // QUAN TRỌNG: Server đã đổi, nhưng React chưa biết. 
      // Phải gọi hàm này để lấy danh sách mới về hiển thị.
      loadProducts();

      setIsModalOpen(false);
      setEditingProduct(null);
    } catch (err) {
      alert("Lỗi API: " + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Xóa thật chứ?")) {
      await api.deleteProduct(id); // Gửi lệnh xóa
      loadProducts(); // Xóa xong nhớ tải lại danh sách
    }
  };

  const openAddModal = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  // 4. Logic xử lý Giỏ hàng (Giữ nguyên)
  const addToCart = (product) => {
    setCart(prev => [...prev, product]);
    alert(`Đã thêm ${product.name} vào giỏ!`);
  };

  // --- RENDER ---

  // Hiển thị loading khi đang gọi API lần đầu
  if (isLoading && products.length === 0) return <div className="h-screen flex items-center justify-center text-orange-500 text-xl font-bold">Đang tải dữ liệu từ MockAPI...</div>;

  if (!session.loggedIn) {
    return <CommandLogin onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans pb-20">
      {/* NAVBAR */}
      <header className={`sticky top-0 z-40 text-white shadow-md ${session.role === 'admin' ? 'bg-gray-800' : 'bg-orange-500'}`}>
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Package size={24} />
            <div>
              <h1 className="font-bold text-lg">Shopee Lite (API Mode)</h1>
              <div className="text-xs flex items-center gap-1 opacity-80">
                {session.role === 'admin' ? <><ShieldCheck size={10} /> ADMIN MODE</> : <><User size={10} /> BUYER MODE</>}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {session.role === 'user' && (
              <div className="relative">
                <ShoppingCart size={24} />
                <span className="absolute -top-2 -right-2 bg-white text-orange-600 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cart.length}
                </span>
              </div>
            )}

            <button onClick={handleLogout} className="flex items-center gap-1 text-sm bg-white/20 px-3 py-1.5 rounded hover:bg-white/30 transition-colors">
              <LogOut size={14} /> Thoát
            </button>
          </div>
        </div>
      </header>

      {/* CONTENT BODY */}
      <main className="container mx-auto px-4 py-6">

        {/* THANH CÔNG CỤ (Cho Admin) */}
        {session.role === 'admin' && (
          <div className="mb-6 flex justify-between items-center bg-white p-4 rounded shadow-sm border-l-4 border-blue-500">
            <div>
              <h2 className="font-bold text-gray-800">Quản lý kho hàng</h2>
              <p className="text-sm text-gray-500">Bạn đang có {products.length} sản phẩm từ MockAPI</p>
            </div>
            <button onClick={openAddModal} className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-blue-700 shadow font-medium">
              <Plus size={18} /> Thêm Mới
            </button>
          </div>
        )}

        {/* DANH SÁCH SẢN PHẨM */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {products.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              role={session.role}
              onAddToCart={addToCart}
              onEdit={openEditModal}
              onDelete={handleDelete}
            />
          ))}
        </div>

        {/* Modal dùng chung cho Admin */}
        <ProductModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleSaveProduct}
          initialData={editingProduct}
        />

      </main>
    </div>
  );
}