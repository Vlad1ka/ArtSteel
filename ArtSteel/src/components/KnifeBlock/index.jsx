import React from 'react';
import classes from './KnifeBlock.module.scss';

function KnifeBlock({ name, price, img, onPlus}) {

  const [cardCount, setCardCount] = React.useState(0);
    const onClickAdd = () => {
        onPlus({name, img, price, cardCount});
        setCardCount(cardCount+1);
    }

  return (
    <div className={classes.knife}>
        <img className={classes.img} src={img} alt="knife" />
        <h4 className={classes.name}>{name}</h4>
        
        <div className={classes.bottom}>
          <div className={classes.price}>{price} руб</div>
          <button className={classes.add} onClick={onClickAdd}> 
            <p>Добавить {cardCount}</p>
          </button>
        </div>
    </div>
  )
}

export default KnifeBlock;