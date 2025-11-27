import React from 'react';
import classes from './Registration.module.scss'

const Registration = () => {
  return (
    <div className={classes.container}>
        <div className={classes.form}>
            <b>Регистрация</b>
            <input type="text" placeholder='Логин'/>
            <input type="password" placeholder='Пароль'/>
            <input type="password" placeholder='Повторите пароль'/>
            <button onClick={() => alert("Регистрация прошла успешно!")}>Зарегистрироваться</button>
        </div>
    </div>
  )
}

export default Registration