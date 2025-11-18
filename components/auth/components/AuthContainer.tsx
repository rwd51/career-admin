import React from 'react';
import styled from 'styled-components';

const AuthContainer = ({ children }: { children: React.ReactNode }) => {
  return <Container>{children}</Container>;
};

export default AuthContainer;

const Container = styled.div`
  max-width: 500px;
  margin: 0 auto;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 90vh;
  padding: 1rem;
`;
