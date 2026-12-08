export interface Item { dataId: string; name: string; category: string; price: number; stock: number; imgUrl: string }
export interface CartItem extends Item { qty: number }
export interface ItemsResponse { success: boolean; items?: Item[]; error?: string }
export interface OrderRecord { orderId: string; itemsId: string; qty: number; total: number; status: boolean; paymentStatus: boolean }
export interface OrderResponse { success: boolean; orderId?: string; dataOrderId?: string; order?: { orderId?: string }; orders?: OrderRecord[]; error?: string; message?: string }
