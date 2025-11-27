import React from 'react';
import classes from './Authorization.module.scss'

const Authorization = () => {
  return (
    <div className={classes.container}>
        <div className={classes.form}>
            <b>Авторизация</b>
            <input type="text" placeholder='Логин'/>
            <input type="password" placeholder='Пароль'/>
            <button onClick={() => alert("Авторизация прошла успешно!")}>Войти</button>
        </div>
    </div>
  )
}

export default Authorization