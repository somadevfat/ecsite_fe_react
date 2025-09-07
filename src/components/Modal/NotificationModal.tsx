import { useSelector } from 'react-redux';
import type { RootState } from '@/stores/store';
import styled from '@emotion/styled';

const Container = styled.div`
  text-align: center;
`;

const Title = styled.h3`
  margin-bottom: 16px;
`;

const Message = styled.p`
  margin-bottom: 24px;
`;

const NotificationModal = () => {
  const { props } = useSelector((state: RootState) => state.modal);
  const { title, successMessage, errorMessage } = props;

  return (
    <Container>
      {title && <Title>{title}</Title>}
      {successMessage && <Message>{successMessage}</Message>}
      {errorMessage && <Message>{errorMessage}</Message>}
    </Container>
  );
};

export default NotificationModal;
