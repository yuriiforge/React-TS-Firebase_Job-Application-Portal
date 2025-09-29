import { useNavigate, useParams } from 'react-router-dom';
import PageTitle from '../../../components/PageTitle';
import { Col, Row, Form, Input, Select } from 'antd';
import TextArea from 'antd/es/input/TextArea';
import FormActionButtons from '../../../components/FormActionButtons';
import { ROUTES } from '../../../config/routes';
import type { JobPost } from '../../../types/jobs';
import { handleAppError } from '../../../utils/errorHandler';
import type { AppDispatch } from '../../../redux/store';
import { useDispatch } from 'react-redux';
import { hideLoading, showLoading } from '../../../redux/slices/alertSlice';
import toast from 'react-hot-toast';
import { jobService } from '../../../services/JobService';

const NewEditJob = () => {
  const { id } = useParams();
  const dispatch: AppDispatch = useDispatch();
  const navigate = useNavigate();

  const onFinish = async (values: JobPost) => {
    try {
      dispatch(showLoading());
      let response = null;

      response = await jobService.add(values);

      if (response.success) {
        toast.success(response.message);
        navigate(ROUTES.postedJobs);
      } else {
        toast.error(response.message);
      }

      dispatch(hideLoading());
    } catch (error) {
      dispatch(hideLoading());
      handleAppError(error);
    }
  };

  return (
    <div>
      <PageTitle title={id ? 'Edit Job' : 'Add New Job Post'} />
      <Form onFinish={onFinish} layout="vertical">
        <Row gutter={[10, 10]}>
          <Col span={12}>
            <Form.Item
              label="Title"
              name="jobTitle"
              rules={[{ required: true, message: 'Please enter job title!' }]}
            >
              <Input className="custom-input" />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item
              label="Industry"
              name="industry"
              rules={[{ required: true, message: 'Please select industry' }]}
            >
              <Select className="custom-select">
                <Select.Option value="it">IT</Select.Option>
                <Select.Option value="finances">Finances</Select.Option>
                <Select.Option value="marketing">Marketing</Select.Option>
                <Select.Option value="realestate">Real Estate</Select.Option>
              </Select>
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item
              label="Location"
              name="location"
              rules={[{ required: true, message: 'Please select location' }]}
            >
              <Select className="custom-select">
                <Select.Option value="usa">USA</Select.Option>
                <Select.Option value="europe">Europe</Select.Option>
                <Select.Option value="asia">Asia</Select.Option>
              </Select>
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item
              label="Company Name"
              name="companyName"
              rules={[{ required: true, message: 'Please enter company name' }]}
            >
              <Input className="custom-input" />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item
              label="Salary"
              name="salary"
              rules={[
                { required: true, message: 'Please enter expected salary' },
              ]}
            >
              <Input className="custom-input" />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item
              label="Job Type"
              name="jobType"
              rules={[{ required: true, message: 'Please select job type' }]}
            >
              <Select className="custom-select">
                <Select.Option value="fullTime">Full Time</Select.Option>
                <Select.Option value="partTime">Part Time</Select.Option>
                <Select.Option value="contract">Contract</Select.Option>
              </Select>
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item
              label="Last Date to Apply"
              name="lastDateToApply"
              rules={[
                { required: true, message: 'Please enter last date to apply' },
              ]}
            >
              <Input type="date" className="custom-input" />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item
              label="Experience"
              name="experience"
              rules={[{ required: true, message: 'Please enter experience' }]}
            >
              <Input className="custom-input" />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item
              label="Notice Period"
              name="noticePeriod"
              rules={[
                { required: true, message: 'Please enter expected salary' },
              ]}
            >
              <Input className="custom-input" />
            </Form.Item>
          </Col>

          <Col span={24}>
            <Form.Item
              label="Job Description"
              name="jobDescription"
              rules={[
                { required: true, message: 'Please enter job description' },
              ]}
            >
              <TextArea className="custom-textarea" />
            </Form.Item>
          </Col>
        </Row>
        <FormActionButtons navigateTo={ROUTES.postedJobs} />
      </Form>
    </div>
  );
};

export default NewEditJob;
