import { Form, Row, Col, Button, Input } from 'antd';

function Education() {
  return (
    <>
      <Form.List name="education">
        {(fields, { add, remove }) => (
          <>
            {fields.map(({ key, name, ...restField }) => (
              <Row gutter={[10, 10]} align="middle" key={key}>
                <Col span={8}>
                  <Form.Item
                    {...restField}
                    name={[name, 'degree']}
                    rules={[{ required: true, message: 'required' }]}
                    label="Degree"
                  >
                    <Input className="custom-input" type="text" />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    {...restField}
                    name={[name, 'institution']}
                    rules={[{ required: true, message: 'required' }]}
                    label="Institution"
                  >
                    <Input className="custom-input" type="text" />
                  </Form.Item>
                </Col>
                <Col span={4}>
                  <Form.Item
                    {...restField}
                    name={[name, 'percentage']}
                    rules={[{ required: true, message: 'required' }]}
                    label="Percentage"
                  >
                    <Input className="custom-input" type="text" />
                  </Form.Item>
                </Col>
                <i
                  className="ri-delete-bin-line delete-icon"
                  onClick={() => remove(name)}
                />
              </Row>
            ))}
            <Form.Item>
              <Button className="primary-outlined-btn" onClick={() => add()}>
                ADD EDUCATION
              </Button>
            </Form.Item>
          </>
        )}
      </Form.List>

      <Form.List name="skills">
        {(fields, { add, remove }) => (
          <>
            {fields.map(({ key, name, ...restField }) => (
              <Row gutter={[10, 10]} align="middle" key={key}>
                <Col span={8}>
                  <Form.Item
                    {...restField}
                    name={[name, 'technology']}
                    rules={[{ required: true, message: 'required' }]}
                    label="Technology"
                  >
                    <Input className="custom-input" type="text" />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    {...restField}
                    name={[name, 'rating']}
                    rules={[{ required: true, message: 'required' }]}
                    label="Rating"
                  >
                    <Input className="custom-input" type="text" />
                  </Form.Item>
                </Col>

                <i
                  className="ri-delete-bin-line delete-icon"
                  onClick={() => remove(name)}
                />
              </Row>
            ))}
            <Form.Item>
              <Button className="primary-outlined-btn" onClick={() => add()}>
                ADD SKILLS
              </Button>
            </Form.Item>
          </>
        )}
      </Form.List>
    </>
  );
}

export default Education;
