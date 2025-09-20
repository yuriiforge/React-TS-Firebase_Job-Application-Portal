interface Props {
  title: string;
}

const PageTitle = ({ title }: Props) => {
  return (
    <div>
      <h2 className="page-title">{title}</h2>
      <div className="divider"></div>
    </div>
  );
};

export default PageTitle;
