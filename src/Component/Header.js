import { ResLOGO } from "../utils/constants.js";
import { use, useContext, useState } from "react";
import { Link } from "react-router";
import useOnlineStatus from "../utils/useOnlineStatus.js";

import UserContext from "../utils/UserContext.js";

import { useSelector } from "react-redux";
const Header = () => {
  const cartItem = useSelector((store) => store.cart.item);
  console.log(cartItem);
  const { userdata } = useContext(UserContext);

  //console.log(userdata);
  const [user, setuser] = useState("Logout");
  const OnlineStatus = useOnlineStatus();
  return (
    <div className="flex justify-between  bg-gray-100  h-30 ">
      <div>
        <img
          className="w-25 h-25 border-black-950 mt-2 ml-10 rounded-[300px]"
          src={ResLOGO}
          alt="logo"
        />
      </div>

      <ul className="flex pt-10  text-lg ...  max-lg:hidden       ">
        <li className="px-10">
          {" "}
          Status: {OnlineStatus ? "Online" : "Offline"}{" "}
        </li>
        <li className="px-10  max-lg:hidden ">
          <Link
            className=" rounded-lg border border-black text-black hover:bg-black hover:text-white transition duration-300 border-none p-2"
            to="/"
          >
            Home
          </Link>
        </li>
        <li className="px-10 ">
          <Link
            className=" rounded-lg border border-black text-black hover:bg-black hover:text-white transition duration-300 border-none p-2"
            to="/about"
          >
            About Us
          </Link>
        </li>
        <li className="px-10">
          <Link
            className=" rounded-lg border border-black text-black hover:bg-black hover:text-white transition duration-300 border-none p-2"
            to="/contact"
          >
            {" "}
            Contact Us{" "}
          </Link>
        </li>

        {/* <li className="px-10">
          <Link
            className=" rounded-lg border border-black text-black hover:bg-black hover:text-white transition duration-300 border-none p-2"
            to="/Carbooking"
          >
            BookNow{" "}
          </Link>
        </li> */}

        <li className="px-10">
          {" "}
          <button
            className=" w-[80px] rounded-lg border border-black text-black hover:bg-black hover:text-white transition duration-300 border-none p-2"
            onClick={() => {
              user === "Login" ? setuser("Logout") : setuser("Login");
            }}
          >
            {user}
          </button>
        </li>

        <Link to="/Cart">
          {" "}
          <li>
            <span
              className="fi fi-sr-cart-shopping-fast"
              style={{ fontSize: "25px" }}
            ></span>{" "}
            <span className="mr-10"> -{cartItem.length} </span>{" "}
          </li>{" "}
        </Link>
      </ul>
    </div>
  );
};

export default Header;
