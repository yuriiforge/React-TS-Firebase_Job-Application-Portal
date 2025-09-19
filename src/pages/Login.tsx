import { Button, Form, Input } from 'antd';
import { Link } from 'react-router-dom';
import { ROUTES } from '../routes';
import type { LoginFormData } from '../types/auth';
import { LoginUser } from '../api/auth';
import toast from 'react-hot-toast';
import { handleAppError } from '../utils/errorHandler';

const LoginPage = () => {
  const handleFinish = async (values: LoginFormData) => {
    try {
      const response = await LoginUser(values);

      if (response.success) {
        toast.success(response.message);
      } else {
        toast.error(response.message);
      }
    } catch (error: unknown) {
      handleAppError(error);
    }
  };

  return (
    <div className="h-screen d-flex justify-content-center align-items-center bg-primary">
      <div className="bg-white p-4 w-350">
        <h3>Jobs - Login</h3>
        <div className="divider"></div>
        <Form onFinish={handleFinish} layout="vertical">
          <Form.Item
            name="email"
            label="Email"
            rules={[{ required: true, message: 'Please enter your email!' }]}
          >
            <Input
              type="text"
              placeholder="john@doe.com"
              style={{ height: '50px' }}
            />
          </Form.Item>
          <Form.Item
            name="password"
            label="Password"
            rules={[{ required: true, message: 'Please enter your password' }]}
          >
            <Input.Password placeholder="********" style={{ height: '50px' }} />
          </Form.Item>
          <Button
            type="primary"
            style={{ backgroundColor: '#171717', height: '50px' }}
            htmlType="submit"
            block
          >
            Login
          </Button>
        </Form>
        <Link to={ROUTES.register} className="d-block mt-2">
          Not a member? Click here to register
        </Link>
      </div>
    </div>
  );
};

export default LoginPage;
