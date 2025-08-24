import { Modal, Form, Input } from 'antd';
import { useEffect } from 'react';

const EditProductModal = ({ visible, onCancel, onSave, product }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    form.setFieldsValue(product);
  }, [product]);

  return (
    <Modal
      title="Chỉnh sửa sản phẩm"
      visible={visible}
      onCancel={onCancel}
      onOk={() => {
        form.validateFields().then(values => onSave(values));
      }}
    >
      <Form form={form} layout="vertical">
        <Form.Item name="title" label="Tên sản phẩm" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="price" label="Giá" rules={[{ required: true }]}>
          <Input type="number" />
        </Form.Item>
      </Form>
    </Modal>
  );
};
export default EditProductModal;