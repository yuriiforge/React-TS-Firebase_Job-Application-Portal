import PageTitle from '../../../components/PageTitle';
import { Button, Form, Tabs } from 'antd';
import PersonalInfo from './PersonalInfo';
import Education from './Education';
import Experience from './Experience';
import type { FormData } from '../../../types/profile';

const Profile = () => {
  const onFinish = (values: FormData) => {
    console.log(values);
  };

  const tabItems = [
    { key: '1', label: 'Personal Info', component: <PersonalInfo /> },
    { key: '2', label: 'Education', component: <Education /> },
    { key: '3', label: 'Experience', component: <Experience /> },
  ];

  return (
    <div>
      <PageTitle title="profile" />
      <Form layout="vertical" onFinish={onFinish}>
        <Tabs
          defaultActiveKey="1"
          items={tabItems.map((tab) => ({
            key: tab.key,
            label: tab.label,
            children: tab.component,
          }))}
        ></Tabs>
        <div className="d-flex justify-content-end gap-4 mt-2">
          <Button className="primary-contained-btn" type="default">
            Cancel
          </Button>
          <Button
            className="primary-outlined-btn"
            type="primary"
            htmlType="submit"
          >
            Save
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default Profile;
