import { useSelector } from "react-redux";
import Items from "./Items";
import { useDispatch } from "react-redux";
import { clearcart } from "../utils/cartSlice";
import { removeItem } from "../utils/cartSlice";

const Cart = () => {
  const item = useSelector((Store) => Store.cart.item);
  const dispatch = useDispatch();
  const handlerClearCart = () => {
    dispatch(clearcart());
  };

  const handlerDeleteCard = () => {
    dispatch(removeItem());
  };
  //console.log(item);
  return (
    <div>
      <div className=" text-left pl-20 pt-10">
        {" "}
        <button
          onClick={handlerDeleteCard}
          className="    pl-1 pr-1 pt-1  pb-1  text-lg ...  ml-20  rounded-l-2xl  rounded-r-2xl  border border-black text-black hover:bg-black hover:text-white transition duration-300 border-none "
        >
          {" "}
          Delete Cart
        </button>{" "}
      </div>

      <div className=" text-right pr-20 pt-10">
        {" "}
        <button
          onClick={handlerClearCart}
          className="    pl-1 pr-1 pt-1  pb-1  text-lg ...  ml-20  rounded-l-2xl  rounded-r-2xl  border border-black text-black hover:bg-black hover:text-white transition duration-300 border-none "
        >
          {" "}
          Clear Cart
        </button>{" "}
      </div>

      <div>
        {" "}
        <h1 className="text-center font-black text-2xl my-10">Cart</h1>
      </div>
      <div className="px-[25] w-6/12 m-auto shadow-2xl py-7  bg-gray-100 rounded-3xl">
        {" "}
        {item.length === 0 ? (
          <h1 className=" text-center text-xl font-bold"> Add a Cart Items </h1>
        ) : (
          <Items item={item} />
        )}
      </div>
    </div>
  );
};

export default Cart;
