import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Table, Button, Flex, Modal, Form, Input } from "antd";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        );
        setUsers(response.data);
        localStorage.setItem(
          "users",
          JSON.stringify(response.data.map((u) => u.id))
        );
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };
    fetchUsers();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  const handleRemove = (id) => {
    const updatedUsers = users.filter((user) => user.id !== id);
    setUsers(updatedUsers);
    localStorage.setItem(
      "users",
      JSON.stringify(updatedUsers.map((u) => u.id))
    );
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    form.setFieldsValue(user);
    setIsModalVisible(true);
  };

  const handleSave = () => {
    form.validateFields().then((values) => {
      setUsers((prev) =>
        prev.map((user) =>
          user.id === editingUser.id ? { ...user, ...values } : user
        )
      );
      setIsModalVisible(false);
      setEditingUser(null);
    });
  };

  const dataSource = users.map((user) => ({
    key: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    website: user.website,
  }));

  const columns = [
    {
      title: "ID",
      dataIndex: "key",
      key: "ID",
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Phone",
      dataIndex: "phone",
      key: "phone",
    },
    {
      title: "Website",
      dataIndex: "website",
      key: "website",
    },
    {
      title: "Action",
      key: "action",
      render: (_, user) => (
        <Flex gap="small">
          <Button
            type="primary"
            onClick={() => navigate(`/UserDetail/${user.key}`)}
          >
            Xem chi tiết
          </Button>
          {currentUser?.role === "admin" && (
            <>
              <Button onClick={() => handleEdit(user)}>Chỉnh sửa</Button>
              <Button danger onClick={() => handleRemove(user.key)}>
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
      <h1>Danh sách người dùng </h1>
      <Table dataSource={dataSource} columns={columns} />

      <Flex justify="center" gap="small" style={{ marginTop: "2rem" }}>
        <Button type="primary" danger onClick={handleLogout}>
          Đăng xuất
        </Button>
        <Button type="primary" onClick={() => navigate("/ProductList")}>
          Danh sách sản phẩm
        </Button>
      </Flex>

      <Modal
        title="Chỉnh sửa người dùng"
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        onOk={handleSave}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="Tên" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="email" label="Email" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="phone" label="Số điện thoại">
            <Input />
          </Form.Item>
          <Form.Item name="website" label="Website">
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default UserList;
