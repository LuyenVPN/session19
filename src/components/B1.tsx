import React, { useMemo } from "react";

type Product = {
  id: number;
  name: string;
  price: number; // Sửa lại thành number
  quantity: number;
};

export default function B1() {
  const listProduct: Product[] = [
    { id: 1, name: "San pham A", price: 100000, quantity: 2 },
    { id: 2, name: "San pham B", price: 200000, quantity: 1 },
  ];

  // Tính tổng dùng useMemo
  const total = useMemo(() => {
    return listProduct.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [listProduct]);

  return (
    <div>
      <h2>Danh sach san pham trong gio hang</h2>
      <ul>
        {listProduct.map((item) => (
          <li key={item.id}>
            ID: {item.id}. {item.name} - Gia: {item.price} vnd - So luong: {item.quantity}
          </li>
        ))}
      </ul>
      <p>Tong gia tri don hang: {total} vnd</p>
    </div>
  );
}
