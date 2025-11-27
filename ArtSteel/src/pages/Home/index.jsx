import React, {useState} from 'react';
import classes from "./Home.module.scss";
import KnifeBlock from "../../components/KnifeBlock"
import Filter from '../../components/Filter';
import Sort from '../../components/Sort';
import { useCart } from '../../components/CartProvider';

 const Home = ({ searchValue }) => {
    const [items, setItems]= React.useState([]);
    const { onAddToCart } = useCart();
    const [categoryId, setCategoryId] = React.useState(0);
    const [sortType, setSortType] = React.useState({
      name: "наименованию",
      sortProperty: "name",
    });

    const [slide, setSlide] = useState(0);

  const slides = [
      { id: 0, image: 'img/slide_1.png'},
      { id: 1, image: 'img/slide_2.png'},
      { id: 2, image: 'img/slide_3.png'},
  ];

  const slidesToShow = 1;
  
  function nextSlide() {
      setSlide((prevSlide) => (prevSlide + 1) % (slides.length - slidesToShow + 1));
  }

  function prevSlide() {
      setSlide((prevSlide) => (prevSlide - 1 + (slides.length - slidesToShow + 1)) % (slides.length - slidesToShow + 1));
  }

  React.useEffect(() => {

    const sortBy = sortType.sortProperty.replace('-', '');
    const order = sortType.sortProperty.includes('-') ? 'asc' : 'desc';
    const category = categoryId > 0 ? `category=${categoryId}` : '';
    const search = searchValue ? `&search=${searchValue}` : "";

    fetch(`https://671e6ae21dfc429919823ea6.mockapi.io/Knifes?${category}&sortBy=${sortBy}&order=${order}${search}`)

      .then((res) => {
        return res.json();
      })
      .then((json) => {
        setItems(json);
      });
    
  },[categoryId, sortType, searchValue]);

  


  return (
    <div className={classes.container}>
      <div className={classes.slider}>
        <p>Ножи — искусство, доступное каждому</p>
        <div className={classes.slider_content}>
          <img className={classes.navigate} onClick={prevSlide} src="./img/arrow-left.png" alt="arrow-left"/>
            {slides.slice(slide, slide + slidesToShow).map((seles) => (
                <div className={classes.card} key={seles.id}>
                    <img src={seles.image} alt='slide' />
                </div>
            ))}
          <img className={classes.navigate} onClick={nextSlide} src="./img/arrow-right.png" alt="arrow-right"/>
        </div>
      </div>
      <div className={classes.content}>
        <div className={classes.left_side}>
          <Filter 
            value={categoryId}
            onChangeCategory={(index) => setCategoryId(index)}
          />
        </div>
        <div className={classes.right_side}>
          <div className={classes.sort}>
            <Sort value={sortType} onChangeSort={(index) => setSortType (index)} />
          </div>
          <div className={classes.cards}>
            {Array.isArray(items) ? items.map((obj) => <KnifeBlock key={obj.id} {...obj} onPlus={onAddToCart}/>) : []}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home;