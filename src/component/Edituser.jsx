import { Drawer, Form, Input } from "antd";
import { useEffect } from "react";
const EditUserDrawer = ({ visible, onClose, onSave, user }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    form.setFieldsValue(user);
  }, [user]);

  return (
    <Drawer
      title="Chỉnh sửa người dùng"
      placement="right"
      onClose={onClose}
      visible={visible}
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
        <Form.Item>
          <button onClick={() => form.validateFields().then(onSave)}>
            Lưu
          </button>
        </Form.Item>
      </Form>
    </Drawer>
  );
};
export default EditUserDrawer;