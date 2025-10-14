import React, { lazy, Suspense, useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import Header from "./Component/Header";
import Body from "./Component/Body";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router";
import About from "./Component/About";
import Contact from "./Component/Contact";
import Error from "./Component/Error";
import RestaurantItem from "./Component/RestaurantItem";
import "@flaticon/flaticon-uicons/css/all/all.css";
import UserContext from "./utils/UserContext";
import { Provider } from "react-redux";
import appStore from "./utils/appStore";
import Cart from "./Component/Cart";

//import CarBooking from "./Component/CarBooking";  this import is not need because of lazy loading woking here

const AppLayout = () => {
  const [user, setUser] = useState();

  useEffect(() => {
    const data = { user: " Syed Naveeth S" };
    setUser(data.user);
  }, []);

  return (
    <div className="app">
      <Provider store={appStore}>
        <UserContext.Provider value={{ userdata: user, setUser }}>
          {" "}
          <Header />
          <Outlet />
        </UserContext.Provider>
      </Provider>
    </div>
  );
};

const CarBooking = lazy(() => import("./Component/CarBooking"));

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { path: "/", element: <Body /> },
      { path: "/about", element: <About /> },
      { path: "/contact", element: <Contact /> },
      { path: "/restaurantItem/:resId", element: <RestaurantItem /> },
      { path: "/Cart", element: <Cart /> },
      {
        path: "/Carbooking",
        element: (
          <Suspense fallback={<h1>Loading......</h1>}>
            <CarBooking />
          </Suspense>
        ),
      },
    ],
    errorElement: <Error />,
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={appRouter} />);
