import React from 'react';
import classes from "./Header.module.scss";
import { useLocation, useNavigate } from 'react-router-dom';
import Search from '../Search';

const Header = ({searchValue, setSearchValue }) => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className={classes.container}>
      <div className={classes.logo} onClick={() => navigate('/')}>
        <img src="img/logo.png" alt="logo"/>
      </div>

      <div className={classes.cart} onClick={() => navigate('/cart')}>
        <img src="img/cart.png" alt="cart" />
        <p>Корзина</p>
      </div>

      <div className={classes.search}>
        {location.pathname === "/" && <Search searchValue={searchValue} setSearchValue={setSearchValue}/>}
      </div>
    
      <div className={classes.reg} onClick={() => navigate('/reg')}>
        <p>Регистрация</p>
      </div>
      <div className={classes.auth} onClick={() => navigate('/auth')}>
        <p>Авторизация</p>
      </div>
    </div>
  )
}

export default Header;