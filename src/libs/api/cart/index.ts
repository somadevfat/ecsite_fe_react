import {apiClient} from '../base/type';
import type {components} from '../../../api-types';

// --- 型定義 ---

// カート内の個々の商品情報 (CartsResponse内で利用)
export type Cart = components['schemas']['Cart'];

// GET /carts, POST /carts, PUT /carts/{cartId} のレスポンス
export type CartsResponse = components['schemas']['CartsResponse'];

// POST /carts, PUT /carts/{cartId} のリクエストボディ
export type UpdateCartRequest = components['schemas']['UpdateRequest'];

// PUT /carts/{cartId}, DELETE /carts/{cartId} のパスパラメータ
// Note: OpenAPIの定義では `ItemId` となっていますが、実際にはカート内の商品を指すID（cartId）です。
export type CartId = components['parameters']['ItemId'];

// TODO: カート情報取得 (GET /carts)
export const getCart = async (): Promise<CartsResponse> => {
  try {
    const response = await apiClient.get<CartsResponse>('/api/carts', {
      headers: {
        'accept': '*/*',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching cart:', error);
    throw error;
  }
};

// TODO: カートに商品追加 (POST /carts)
export const addToCart = async (request: UpdateCartRequest): Promise<CartsResponse> => {
  try {
    const response = await apiClient.post<CartsResponse>('/api/carts', request, {
      headers: {
        'accept': '*/*',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error adding to cart:', error);
    throw error;
  }
};

// TODO: カートの商品数量を更新 (PUT /carts/{cartId})
export const updateCartItem = async (cartId: CartId, request: UpdateCartRequest): Promise<CartsResponse> => {
  try {
    const response = await apiClient.put<CartsResponse>(`/api/carts/${cartId}`, request, {
      headers: {
        'accept': '*/*',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error updating cart item:', error);
    throw error;
  }
};

// TODO: カートから商品を削除 (DELETE /carts/{cartId})
export const deleteCartItem = async (cartId: CartId): Promise<void> => {
  try {
    await apiClient.delete<void>(`/api/carts/${cartId}`, {
      headers: {
        'accept': '*/*',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
  } catch (error) {
    console.error('Error deleting cart item:', error);
    throw error;
  }
};
