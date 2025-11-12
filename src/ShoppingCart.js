import React, { useState } from "react";
import SearchComponent from "./SearchComponent";
import ShowCourseComponent from "./ShowCourseCoponent";
import UserCartComponent from "./UserCartComponent";
import { useNavigate } from "react-router-dom";
import './ShoppingCart.css'; // Import your CSS file for styling


function ShoppingCart() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([
    { id: 1, name: "SAMOZA", price: 40, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIWk5FtcfOXOJYk2jH4zGk6bbLiyrOnxBGFg&s" },
    { id: 2, name: "POPCORN", price: 120, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdovuwl9cJ6ifcn4Env8Bril2igzNO5BBS1g&s" },
    { id: 3, name: "FRENCH FRIES", price: 160, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3AxgTu-wTswJb6IvfmiEqlwviq5Uia1eg6A&s" },
    { id: 4, name: "PEPSI", price: 80, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsq_vyWhY0XLZGcad_83aFMGFymYn-ZMA3YQ&s" },
    { id: 5, name: "PIZZA", price: 200, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe_JxFF10hq9zae8kUCS6QdEO-LhD_53zMitvhz9TxRWfAUupbOYbhWKtm53CP0ikPyW4&usqp=CAU" },

    { id: 6, name: "HOT COFFEE", price: 160, image: "https://t4.ftcdn.net/jpg/01/16/61/93/360_F_116619399_YA611bKNOW35ffK0OiyuaOcjAgXgKBui.jpg" },

    { id: 7, name: "ICE CREAM", price: 80, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSr8Hkv-dgOSiIjA9LjMRxATolCwehkVpCWyA&s" },
    { id: 8, name: "BURGER", price: 190, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9A0nQEdvSw6RHsa9PMNmxR0Jh72hCDMwIwg&s" },
  ]);

  const [cartCourses, setCartCourses] = useState([]);
  const [searchCourse, setSearchCourse] = useState("");

  const addCourseToCartFunction = (GFGcourse) => {
    const alreadyCourses = cartCourses.find(item => item.product.id === GFGcourse.id);
    if (alreadyCourses) {
      setCartCourses(cartCourses.map(item =>
        item.product.id === GFGcourse.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCartCourses([...cartCourses, { product: GFGcourse, quantity: 1 }]);
    }
  };

  const deleteCourseFromCartFunction = (GFGCourse) => {
    setCartCourses(cartCourses.filter(item => item.product.id !== GFGCourse.id));
  };

  const totalAmountCalculationFunction = () => {
    return cartCourses.reduce((total, item) => total + item.product.price * item.quantity, 0);
  };

  const courseSearchUserFunction = (event) => {
    setSearchCourse(event.target.value);
  };

  const filterCourseFunction = courses.filter((course) =>
    course.name.toLowerCase().includes(searchCourse.toLowerCase())
  );

  return (
    <div className="App">
      {/* <button className="back-to-home" onClick={() => navigate("/contact")}>
        🔙 Back to Home
      </button> */}

      <SearchComponent searchCourse={searchCourse} courseSearchUserFunction={courseSearchUserFunction} />
      <main className="App-main">
        <ShowCourseComponent
          courses={courses}
          filterCourseFunction={filterCourseFunction}
          addCourseToCartFunction={addCourseToCartFunction}
        />

        <UserCartComponent
          cartCourses={cartCourses}
          deleteCourseFromCartFunction={deleteCourseFromCartFunction}
          totalAmountCalculationFunction={totalAmountCalculationFunction}
          setCartCourses={setCartCourses}
        />
      </main>
    </div>
  );
}

export default ShoppingCart;
