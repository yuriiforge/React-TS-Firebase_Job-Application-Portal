import { Form, Input } from 'antd';
import { Link } from 'react-router-dom';
import { ROUTES } from '../routes';

type LoginFormData = {
  email: string;
  password: string;
};

const LoginPage = () => {
  const handleFinish = (values: LoginFormData) => {
    console.log('Success: ', values);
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
          <button type="submit" className="primary-contained-btn w-100 mt-2">
            Login
          </button>
        </Form>
        <Link to={ROUTES.register} className="d-block mt-2">
          Not a member? Click here to register
        </Link>
      </div>
    </div>
  );
};

export default LoginPage;
