import { request } from './api';

export const getOrders = (query) => request(`/orders?query=${encodeURIComponent(query || '')}`);
export const assignPhotoNumber = (orderId, photoNumber) => request(`/orders/${orderId}/photo-number`, {
  method: 'PUT',
  body: JSON.stringify({ photoNumber }),
});
