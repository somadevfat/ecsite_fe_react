import styled from '@emotion/styled';

export const CartItemContainer = styled.div`
  display: flex;
  align-items: center;
  padding: 16px 0;
  border-bottom: 1px solid #e0e0e0;
`;

export const ItemImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
  margin-right: 16px;
`;

export const ItemInfo = styled.div`
  flex-grow: 1;
`;

export const ItemName = styled.p`
  font-size: 1rem;
  font-weight: bold;
  margin: 0;
`;

export const ItemPrice = styled.p`
  font-size: 0.9rem;
  color: #555;
  margin: 4px 0 0;
`;

export const ItemControls = styled.div`
  display: flex;
  align-items: center;
  margin-left: 16px;
`;

export const QuantitySelector = styled.div`
  display: flex;
  align-items: center;
  margin-right: 16px;
`;

export const QuantityButton = styled.button`
  width: 28px;
  height: 28px;
  font-size: 1rem;
  border: 1px solid #cccccc;
  background-color: #f0f0f0;
  cursor: pointer;
`;

export const QuantityDisplay = styled.span`
  padding: 0 12px;
  font-size: 1rem;
  min-width: 40px;
  text-align: center;
`;

export const DeleteButton = styled.button`
  background: none;
  border: none;
  color: #ff4d4f;
  cursor: pointer;
  font-size: 0.9rem;

  &:hover {
    text-decoration: underline;
  }
`;
