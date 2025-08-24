import { useEffect, useState } from "react";
import { Table, Button, Image, Flex, Modal, Form, Input } from "antd";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("https://fakestoreapi.com/products");
        setProducts(res.data);
      } catch (err) {
        console.error("Lỗi khi lấy sản phẩm:", err);
      }
    };
    fetchProducts();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  const handleDelete = (id) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    form.setFieldsValue(product);
    setIsModalVisible(true);
  };

  const handleSave = () => {
    form.validateFields().then((values) => {
      setProducts((prev) =>
        prev.map((item) =>
          item.id === editingProduct.id ? { ...item, ...values } : item
        )
      );
      setIsModalVisible(false);
      setEditingProduct(null);
    });
  };

  const columns = [
    {
      title: "Ảnh",
      dataIndex: "image",
      key: "image",
      render: (img) => <Image src={img} alt="product" width={50} />,
    },
    {
      title: "Tên sản phẩm",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Giá",
      dataIndex: "price",
      key: "price",
      render: (price) => `$${price}`,
    },
    {
      title: "Danh mục",
      dataIndex: "category",
      key: "category",
    },
    {
      title: "Hành động",
      key: "action",
      render: (_, record) => (
        <Flex gap="small">
          <Button
            type="primary"
            onClick={() => navigate(`/products/${record.id}`)}
          >
            Xem chi tiết
          </Button>
          {currentUser?.role === "admin" && (
            <>
              <Button onClick={() => handleEdit(record)}>Chỉnh sửa</Button>
              <Button danger onClick={() => handleDelete(record.id)}>
                Xóa
              </Button>
            </>
          )}
        </Flex>
      ),
    },
  ];

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Danh sách sản phẩm </h1>
      <Table dataSource={products} columns={columns} rowKey="id" />

      <Flex justify="center" gap="small" style={{ marginTop: "2rem" }}>
        <Button type="primary" danger onClick={handleLogout}>
          Đăng xuất
        </Button>
        <Button type="primary" onClick={() => navigate("/userlist")}>
          Danh sách người dùng
        </Button>
      </Flex>

      <Modal
        title="Chỉnh sửa sản phẩm"
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        onOk={handleSave}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="title"
            label="Tên sản phẩm"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>
          <Form.Item name="price" label="Giá" rules={[{ required: true }]}>
            <Input type="number" />
          </Form.Item>
          <Form.Item name="category" label="Danh mục">
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ProductList;
