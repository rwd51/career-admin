import { Button, Form, Input, Spin, Typography } from 'antd';
import { useRouter } from 'next/router';
import styled from 'styled-components';
import { useEffect, useState } from 'react';
const { Title, Text } = Typography;
import agentApi from '../../agentapi/Agentapi';
import { isLoggedIn, parseJwt } from './CheckLogin';
import CryptoJS from "crypto-js";


const SignInPage = () => {
  const router = useRouter()
  const [errorMessage, setErrorMessage] = useState(false)
  const [loading, setLoading] = useState(false)
  const [pageLoader, setPageLoader] = useState(true)
  const secretKey = process.env.NEXT_PUBLIC_SECRET_KEY;

  useEffect(() => {
    if (isLoggedIn()) {
      router.push('/candidates')
    } else {
      setPageLoader(false)
    }
  }, [])
  const handleSubmit = async (data: any) => {
    setLoading(true)
    const payload = {
      username: data.username,
      password: data.password
    }
    try {
      const response = await agentApi.post('/admin/login/', payload)
      const accessToken = response?.data?.access
      const refreshToken = response?.data?.refresh
      const parsedToken = parseJwt(accessToken)
      const encryptedData = CryptoJS.AES.encrypt(parsedToken?.username, secretKey || '' ).toString();
    
      typeof window !== 'undefined' && localStorage.setItem('token', accessToken);
      typeof window !== 'undefined' && localStorage.setItem('refreshToken', refreshToken);
      typeof window !== 'undefined' && localStorage.setItem('username', encryptedData);
      typeof window !== 'undefined' && localStorage.setItem('user_id', parsedToken?.user_id);

      setLoading(false)
      setErrorMessage(false)
      router.push('/candidates')
    } catch (error) {
      setLoading(false)
      setErrorMessage(true)
    }
  };
  if (pageLoader) {
    return <Spin style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }} />;
  }
  return (
    <Container>
      <FormContainer
        name="basic"
        initialValues={{ remember: true }}
        onFinish={handleSubmit}
      >
        <TitleText level={3}>Login</TitleText>
        <Form.Item
          label="Username"
          name="username"
          rules={[{ required: true, message: 'Please input your username!' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Password"
          name="password"
          rules={[{ required: true, message: 'Please input your password!' }]}
        >
          <Input.Password />
        </Form.Item>
        {errorMessage && (
          <FormError type="danger">Incorrect username or password</FormError>
        )}
        <Button
          style={{ alignSelf: 'center' }}
          type="primary"
          htmlType="submit"
          loading={loading}
        >
          Submit
        </Button>
      </FormContainer>
    </Container>
  );
};

export default SignInPage;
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
