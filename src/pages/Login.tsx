import { Button, Form, Input } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import { ROUTES } from '../config/routes';
import type { LoginFormData } from '../types/auth';
import toast from 'react-hot-toast';
import { handleAppError } from '../utils/errorHandler';
import { LocalStorageNames } from '../enums/local-storage';
import type { AppDispatch } from '../redux/store';
import { useDispatch } from 'react-redux';
import { hideLoading, showLoading } from '../redux/slices/alertSlice';
import { authService } from '../services/AuthService';

const LoginPage = () => {
  const dispatch: AppDispatch = useDispatch();

  const navigate = useNavigate();

  const handleFinish = async (values: LoginFormData) => {
    try {
      dispatch(showLoading());

      const response = await authService.login(values);

      dispatch(hideLoading());

      if (response.success) {
        toast.success(response.message);

        localStorage.setItem(
          LocalStorageNames.User,
          JSON.stringify(response.data)
        );

        navigate(ROUTES.home);
      } else {
        toast.error(response.message);
        dispatch(hideLoading());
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
