import { Button } from 'antd';
import { useNavigate } from 'react-router-dom';

interface Props<T> {
  navigateTo: string;
  onFinish?: (values: T) => void;
}

const FormActionButtons = <T,>({ navigateTo, onFinish }: Props<T>) => {
  const navigate = useNavigate();

  return (
    <div className="d-flex justify-content-end gap-4 mt-2">
      <Button
        onClick={() => navigate(navigateTo)}
        className="primary-contained-btn"
        type="default"
      >
        Cancel
      </Button>
      <Button
        onClick={() => {
          onFinish?.({} as T);
        }}
        className="primary-outlined-btn"
        type="primary"
        htmlType="submit"
      >
        Save
      </Button>
    </div>
  );
};

export default FormActionButtons;
