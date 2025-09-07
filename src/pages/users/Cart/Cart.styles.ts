import styled from '@emotion/styled';

export const Container = styled.div`
  max-width: 900px;
  margin: 40px auto;
  padding: 20px;
`;

export const Title = styled.h1`
  font-size: 1.8rem;
  margin-bottom: 24px;
`;

export const CartContents = styled.div``;

export const Summary = styled.div`
  margin-top: 24px;
  padding-top: 24px;
  border-top: 2px solid #333;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const TotalPrice = styled.p`
  font-size: 1.2rem;
  font-weight: bold;
`;

export const CheckoutButton = styled.button`
  padding: 12px 24px;
  font-size: 1rem;
  font-weight: bold;
  color: white;
  background-color: #007bff;
  border: none;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    background-color: #0056b3;
  }
`;

export const EmptyCartMessage = styled.div`
  text-align: center;
  padding: 40px;
  font-size: 1.2rem;
`;
