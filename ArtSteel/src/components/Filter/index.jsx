import React from 'react';
import classes from "./Filter.module.scss"

const Filter = ({value, onChangeCategory}) => {

    const category = ['Все', 'Новинки', 'Авторские', 'Охотничьи'];

    return (
        <div className={classes.filter}>
            <p>Фильтрация</p>
            <div className={classes.list}>
                {
                    category.map((categoryName, index) => (
                        <button 
                            key={index}
                            onClick={() => onChangeCategory(index)}
                            className={value === index ? classes.active : ''}>
                            {categoryName} </button>
                    ))
                }
            </div>
        </div>
    )
}
export default Filter;