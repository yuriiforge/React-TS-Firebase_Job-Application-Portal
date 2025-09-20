import PageTitle from '../../../components/PageTitle';
import { Button, Form, Tabs } from 'antd';
import PersonalInfo from './PersonalInfo';
import Education from './Education';
import Experience from './Experience';
import type { UpdateProfileFormData } from '../../../types/profile';
import useUserData from '../../../hooks/useUserData';
import { useUpdateProfile } from '../../../hooks/useUpdateProfile';

const Profile = () => {
  const { userData } = useUserData();
  const { updateProfile } = useUpdateProfile();

  const onFinish = (values: UpdateProfileFormData) => {
    updateProfile(values);
  };

  const tabItems = [
    { key: '1', label: 'Personal Info', component: <PersonalInfo /> },
    { key: '2', label: 'Education', component: <Education /> },
    { key: '3', label: 'Experience', component: <Experience /> },
  ];

  return (
    <div>
      <PageTitle title="profile" />
      {userData && (
        <Form layout="vertical" onFinish={onFinish} initialValues={userData}>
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
      )}
    </div>
  );
};

export default Profile;
