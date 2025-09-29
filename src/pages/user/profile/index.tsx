import PageTitle from '../../../components/PageTitle';
import { Form, Tabs } from 'antd';
import PersonalInfo from './PersonalInfo';
import Education from './Education';
import Experience from './Experience';
import type { UpdateProfileFormData } from '../../../types/profile';
import useUserData from '../../../hooks/useUserData';
import { useUpdateProfile } from '../../../hooks/useUpdateProfile';
import FormActionButtons from '../../../components/FormActionButtons';
import { ROUTES } from '../../../config/routes';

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
          <FormActionButtons navigateTo={ROUTES.profile} />
        </Form>
      )}
    </div>
  );
};

export default Profile;
