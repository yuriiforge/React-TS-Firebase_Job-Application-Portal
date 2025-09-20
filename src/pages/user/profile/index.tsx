import PageTitle from '../../../components/PageTitle';
import { Form, Tabs } from 'antd';
import PersonalInfo from './PersonalInfo';
import Education from './Education';
import Experience from './Experience';

const { TabPane } = Tabs;

export interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  portfolio: string;
  careerObjective: string;
  address: string;

  education?: {
    degree: string;
    institution: string;
    percentage: string;
  }[];

  skills?: {
    technology: string;
    rating: string;
  }[];

  experience?: {
    company: string;
    designation: string;
    duration: string;
    location: string;
  }[];

  projects?: {
    title: string;
    description: string;
    duration: string;
  }[];
}

const Profile = () => {
  const onFinish = (values: FormData) => {
    console.log(values);
  };
  return (
    <div>
      <PageTitle title="profile" />
      <Form layout="vertical" onFinish={onFinish}>
        <Tabs defaultActiveKey="1">
          <TabPane tab="Personal Info" key={1}>
            <PersonalInfo />
          </TabPane>
          <TabPane tab="Education" key={2}>
            <Education />
          </TabPane>
          <TabPane tab="Experience" key={3}>
            <Experience />
          </TabPane>
        </Tabs>
        <div className="d-flex justify-content-end">
          <button className="primary-outlined-btn">Cancel</button>
          <button className="primary-contained-btn" type="submit">
            Save
          </button>
        </div>
      </Form>
    </div>
  );
};

export default Profile;
