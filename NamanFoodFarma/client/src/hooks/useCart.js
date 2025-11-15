import { useSelector, useDispatch } from 'react-redux';
import { addToCart, removeFromCart, updateQuantity, clearCart } from '../redux/slices/cartSlice';

export const useCart = () => {
  const dispatch = useDispatch();
  const { items, total } = useSelector((state) => state.cart);

  const add = (product) => {
    dispatch(addToCart({
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    }));
  };

  const remove = (productId) => {
    dispatch(removeFromCart(productId));
  };

  const updateQty = (productId, quantity) => {
    if (quantity > 0) {
      dispatch(updateQuantity({ productId, quantity }));
    }
  };

  const clear = () => {
    dispatch(clearCart());
  };

  return {
    items,
    total,
    itemCount: items.length,
    add,
    remove,
    updateQty,
    clear,
  };
};
