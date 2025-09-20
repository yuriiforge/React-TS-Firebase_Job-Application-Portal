import { Form, Row, Col, Button, Input } from 'antd';
import TextArea from 'antd/es/input/TextArea';

function Experince() {
  return (
    <>
      <Form.List name="experience">
        {(fields, { add, remove }) => (
          <>
            {fields.map(({ key, name, ...restField }) => (
              <Row gutter={[10, 10]} align="middle" key={key}>
                <Col span={8}>
                  <Form.Item
                    {...restField}
                    name={[name, 'company']}
                    rules={[{ required: true, message: 'required' }]}
                    label="Company"
                  >
                    <Input className="custom-input" type="text" />
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item
                    {...restField}
                    name={[name, 'designation']}
                    rules={[{ required: true, message: 'required' }]}
                    label="Designation"
                  >
                    <Input className="custom-input" type="text" />
                  </Form.Item>
                </Col>
                <Col span={4}>
                  <Form.Item
                    {...restField}
                    name={[name, 'duration']}
                    rules={[{ required: true, message: 'required' }]}
                    label="Duration"
                  >
                    <Input className="custom-input" type="text" />
                  </Form.Item>
                </Col>
                <Col span={4}>
                  <Form.Item
                    {...restField}
                    name={[name, 'location']}
                    rules={[{ required: true, message: 'required' }]}
                    label="Location"
                  >
                    <Input className="custom-input" type="text" />
                  </Form.Item>
                </Col>
                <i
                  className="ri-delete-bin-line mt-3 delete-icon"
                  onClick={() => remove(name)}
                />
              </Row>
            ))}
            <Form.Item>
              <Button className="primary-outlined-btn " onClick={() => add()}>
                ADD EXPERINCE
              </Button>
            </Form.Item>
          </>
        )}
      </Form.List>
      <Form.List name="projects">
        {(fields, { add, remove }) => (
          <>
            {fields.map(({ key, name, ...restField }) => (
              <Row gutter={[10, 10]} align="middle" key={key}>
                <Col span={8}>
                  <Form.Item
                    {...restField}
                    name={[name, 'title']}
                    rules={[{ required: true, message: 'required' }]}
                    label="Title"
                  >
                    <Input className="custom-input" type="text" />
                  </Form.Item>
                </Col>
                <Col span={10} className="mt-4">
                  <Form.Item
                    {...restField}
                    name={[name, 'description']}
                    rules={[{ required: true, message: 'required' }]}
                    label="Description"
                  >
                    <TextArea rows={1} className="custom-textarea" />
                  </Form.Item>
                </Col>
                <Col span={4}>
                  <Form.Item
                    {...restField}
                    name={[name, 'duration']}
                    rules={[{ required: true, message: 'required' }]}
                    label="Duration"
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
                ADD PROJECT
              </Button>
            </Form.Item>
          </>
        )}
      </Form.List>
    </>
  );
}

export default Experince;
