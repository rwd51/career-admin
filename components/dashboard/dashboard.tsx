import { Form,Typography } from 'antd';
import styled from 'styled-components';
const { Title, Text } = Typography;


const Dashboard = () => {
  
  return (
    <Container>
      <Typography>Welcome to dashboard</Typography>
    </Container>
  );
};

export default Dashboard;
const Container = styled.div`
  max-width: 500px;
  margin: 0 auto;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 90vh;
  padding: 1rem;
`;

const FormContainer = styled(Form)`
  width: 100%;
  border: 1px solid #ccc;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;
`;

const TitleText = styled(Title)`
  text-align: center;
  padding-bottom: 1rem;
`;

const FormError = styled(Text)`
  padding-bottom: 1rem;
  text-align: center;
`;
