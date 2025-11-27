import React from "react";

import Header from "./components/Header";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import {Routes, Route} from "react-router-dom";
import { CartProvider } from './components/CartProvider';
import Registration from "./pages/Registration";
import Authorization from "./pages/Authorization";

function App() {

  const [searchValue, setSearchValue] = React.useState('');

  return (
      <CartProvider>
      <Header searchValue={searchValue} setSearchValue={setSearchValue}/>
          <Routes>
            <Route path="/" element={<Home searchValue={searchValue}/>}/>
            <Route path="/cart" element={<Cart/>}/>
            <Route path="/reg" element={<Registration/>}/>
            <Route path="/auth" element={<Authorization/>}/>
          </Routes>
          </CartProvider>
  );
}

export default App;
