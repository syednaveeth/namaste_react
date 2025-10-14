import { useDispatch } from "react-redux";
import { addItem } from "../utils/cartSlice";

const Items = ({ item }) => {
  //console.log(item);
  const dispatch = useDispatch();
  const onclickhandler = (item) => {
    dispatch(addItem(item));
  };

  return (
    <div>
      {item?.map((i, index) => (
        <div className="border-b p-4 m-4" key={index}>
          {" "}
          <span className="font-bold text-xl ">
            {" "}
            {i?.card?.info?.name}{" "}
          </span>{" "}
          <p className=" flex hover:bg-gray-200 mt-10 hover:border p-2 rounded-2xl">
            {i?.card?.info?.description}
            <span className=" px-10 text-center ">
              {" "}
              <img
                className=" flex w-[750] h-[150] border-2 rounded-3xl"
                src={
                  "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/" +
                  i?.card?.info?.imageId
                }
              />{" "}
              <button
                onClick={() => onclickhandler(i)}
                className="  border-1 shadow-gray-800 p-2 mt-2 border-black rounded-2xl text-green-400 hover:bg-white font-bold  bg-black"
              >
                Add+
              </button>{" "}
            </span>{" "}
          </p>{" "}
        </div>
      ))}
    </div>
  );
};

export default Items;
