import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Card, Spin } from "antd";
import axios from "axios";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error("Lỗi khi lấy chi tiết:", err));
  }, [id]);

  if (!product) return <Spin tip="Đang tải sản phẩm..." />;

  return (
    <Card title={product.title} style={{ width: 600, margin: "2rem auto" }}>
      <img src={product.image} alt={product.title} style={{ width: "100px" }} />
      <p>
        <strong>Giá:</strong> ${product.price}
      </p>
      <p>
        <strong>Danh mục:</strong> {product.category}
      </p>
      <p>
        <strong>Mô tả:</strong> {product.description}
      </p>
    </Card>
  );
};

export default ProductDetail;
