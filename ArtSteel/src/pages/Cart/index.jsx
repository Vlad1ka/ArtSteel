import React from 'react';
import classes from '../Cart/Cart.module.scss';
import { useCart } from '../../components/CartProvider'; 
import { useNavigate } from 'react-router-dom';

const Cart = () => {

  const { cartItems, onIncrease, onDecrease, onRemove } = useCart();

  // Функция для подсчета общей стоимости
  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.cardCount, 0);

  const navigate = useNavigate();

  return (
    <div>
      <div className={classes.container}>
        <div className={classes.title}>
          <p>Корзина</p>
        </div>
        <div className={classes.cards}>
          {Array.isArray(cartItems) && cartItems.map(({id, img, name, price, cardCount}) => (
          <div className={classes.card} key={id}>
            <img className={classes.img} src={img} alt="img" />
            <div className={classes.card_text}>
              <p>{name}</p>
            </div>
            <div className={classes.quantity}>
              <img src="./img/minus.png" alt="minus" onClick={() => onDecrease(name, price)}/>
              <p>{cardCount}</p>
              <img src="./img/plus.png" alt="plus" onClick={()=> onIncrease(name, price)}/>
            </div>
            <div className={classes.price}>
              <p>{price*cardCount} ₽</p>
            </div>
            <div className={classes.delete}>
              <img src="./img/delete.png" alt="delete" onClick={() => onRemove(name, price)}/>
            </div>
          </div>
          ))}
        </div>
        <div className={classes.total}>
          <p>Итого: {totalPrice} руб</p>
          <button onClick={() => alert("Ваш заказ оформлен!")}>Оплатить</button>
        </div>
      </div>
    </div>
  )
}

export default Cart