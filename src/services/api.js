// src/services/api.js

// Dán link bạn vừa copy từ mockapi.io vào đây
const API_URL = 'https://692bf36ec829d464006e0a4d.mockapi.io/product';

export const api = {
  // 1. GET: Lấy danh sách sản phẩm
  subscribeProducts: (callback) => {
    // Với API thường, chúng ta phải tự gọi lại (polling) hoặc dùng useEffect ở ngoài
    // Ở đây mình viết hàm fetch đơn giản trả về Promise
    fetch(API_URL)
      .then(res => res.json())
      .then(data => callback(data))
      .catch(err => console.error("Lỗi lấy dữ liệu:", err));

    // Lưu ý: MockAPI không realtime như Firebase, nên bạn phải F5 hoặc gọi lại hàm này mới thấy dữ liệu mới
  },

  // 2. POST: Thêm mới sản phẩm
  createProduct: async (product) => {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...product,
        createdAt: new Date().toISOString(),
        price: Number(product.price)
      })
    });
    return res.json();
  },

  // 3. PUT: Cập nhật sản phẩm
  updateProduct: async (id, product) => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...product,
        price: Number(product.price)
      })
    });
    return res.json();
  },

  // 4. DELETE: Xóa sản phẩm
  deleteProduct: async (id) => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    });
    return res.json();
  }
};

