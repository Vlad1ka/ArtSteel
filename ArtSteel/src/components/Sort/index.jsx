import React from 'react';
import classes from './Sort.module.scss';

const Sort = ({value, onChangeSort}) => {
    const [open, setOpen] = React.useState(false);

    const list = [
        { name: "наименованию", sortProperty: "name"},
        { name: "цене", sortProperty: "price"},
    ];

    const onClickListItem = (i) => {
        onChangeSort(i);
        setOpen(false);
    };

  return (
    <div className={classes.sort}>
      <div className={classes.label}>
        <b>Сортировать по:</b>
        <p onClick={() => setOpen(!open)}> <img src="./img/arrow-sort.png" alt="sort" /> {value.name} </p>
      </div>
      {open && (
          <div className={classes.popup}>
              <div className={classes.list}>
                  {list.map((obj, index) => (
                      <p 
                          onClick={() => onClickListItem(obj)}
                          className={
                              value.sortProperty === obj.sortProperty ? classes.active : ""
                          }
                          key={index}
                      >
                          {obj.name}{""}
                      </p>
                  ))}
              </div>
          </div>
      )}
    </div>
  )
}

export default Sort;