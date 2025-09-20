import { Col, Form, Input, Row } from 'antd';
import TextArea from 'antd/es/input/TextArea';

const PersonalInfo = () => {
  return (
    <Row gutter={[16, 16]}>
      <Col span={8}>
        <Form.Item label="First Name" name="firstName">
          <Input className="custom-input" placeholder="John" />
        </Form.Item>
        <Form.Item label="Last Name" name="lastName">
          <Input className="custom-input" placeholder="Doe" />
        </Form.Item>
        <Form.Item label="Email" name="email">
          <Input
            className="custom-input"
            type="email"
            placeholder="john@doe.com"
          />
        </Form.Item>
      </Col>
      <Col span={8}>
        <Form.Item label="Phone Number" name="phoneNumber">
          <Input className="custom-input" placeholder="+123456789" />
        </Form.Item>
      </Col>
      <Col span={8}>
        <Form.Item label="Portfolio" name="portfolio">
          <Input className="custom-input" placeholder="github.com" />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label="Career Objective" name="carreerObjective">
          <TextArea
            rows={4}
            className="custom-textarea"
            placeholder="I want to become proficient full stack dev"
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label="Address" name="address">
          <TextArea
            rows={4}
            className="custom-textarea"
            placeholder="Country, city, street 123, postal code"
          />
        </Form.Item>
      </Col>
    </Row>
  );
};

export default PersonalInfo;
