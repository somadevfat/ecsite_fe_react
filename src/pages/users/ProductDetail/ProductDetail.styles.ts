import styled from '@emotion/styled';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
`;

export const ProductImage = styled.img`
  max-width: 400px;
  height: auto;
  margin-bottom: 20px;
  border-radius: 8px;
`;

export const ProductName = styled.h1`
  font-size: 2rem;
  margin-bottom: 10px;
`;

export const ProductPrice = styled.p`
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 20px;
`;

export const Description = styled.div`
  margin-top: 20px;
  line-height: 1.6;
`;

export const AddToCartButton = styled.button`
  margin-top: 20px;
  padding: 10px 20px;
  font-size: 1rem;
  cursor: pointer;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  transition: background-color 0.2s;

  &:hover {
    background-color: #0056b3;
  }

  &:disabled {
    background-color: #cccccc;
    cursor: not-allowed;
  }
`;

export const QuantitySelector = styled.div`
  display: flex;
  align-items: center;
  margin-top: 20px;
`;

export const QuantityButton = styled.button`
  width: 30px;
  height: 30px;
  font-size: 1.2rem;
  border: 1px solid #cccccc;
  background-color: #f0f0f0;
  cursor: pointer;
`;

export const QuantityDisplay = styled.span`
  padding: 0 15px;
  font-size: 1.2rem;
  min-width: 50px;
  text-align: center;
`;

