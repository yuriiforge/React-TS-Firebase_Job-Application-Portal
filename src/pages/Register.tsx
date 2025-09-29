import { Button, Form, Input } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import { ROUTES } from '../config/routes';
import { handleAppError } from '../utils/errorHandler';
import type { RegisterFormData } from '../types/auth';
import toast from 'react-hot-toast';
import type { AppDispatch } from '../redux/store';
import { useDispatch } from 'react-redux';
import { hideLoading, showLoading } from '../redux/slices/alertSlice';
import { authService } from '../services/AuthService';

const RegisterPage = () => {
  const dispatch: AppDispatch = useDispatch();

  const navigate = useNavigate();

  const handleFinish = async (values: RegisterFormData) => {
    try {
      dispatch(showLoading());

      const response = await authService.register(values);

      dispatch(hideLoading());
      if (response.success) {
        toast.success(response.message);
        navigate(ROUTES.home);
      } else {
        toast.error(response.message);
      }
    } catch (error: unknown) {
      handleAppError(error);
      dispatch(hideLoading());
    }
  };

  return (
    <div className="h-screen d-flex justify-content-center align-items-center bg-primary">
      <div className="bg-white p-4 w-350">
        <h3>Jobs - Register</h3>
        <div className="divider"></div>
        <Form onFinish={handleFinish} layout="vertical">
          <Form.Item
            name="name"
            label="Name"
            rules={[{ required: true, message: 'Please enter your name!' }]}
          >
            <Input
              className="custom-input"
              type="text"
              placeholder="John Doe"
              style={{ height: '50px' }}
            />
          </Form.Item>
          <Form.Item
            name="email"
            label="Email"
            rules={[{ required: true, message: 'Please enter your email!' }]}
          >
            <Input
              className="custom-input"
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
            <Input.Password
              className="custom-input"
              placeholder="********"
              style={{ height: '50px' }}
            />
          </Form.Item>
          <Button
            style={{ backgroundColor: '#171717', height: '50px' }}
            type="primary"
            htmlType="submit"
            block
          >
            Register
          </Button>
        </Form>
        <Link to={ROUTES.login} className="d-block mt-2">
          Already a member? Click here to login
        </Link>
      </div>
    </div>
  );
};

export default RegisterPage;
