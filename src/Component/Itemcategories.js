import { useState } from "react";
import Items from "./Items";

const Itemcategories = ({
  titles,
  index,
  showIndex,
  showItem,
  setShowIndex,
}) => {
  // const [show, setShow] = useState();
  //console.log(props.titles.card.card);
  const showItemHandler = () => {
    // setShowIndex();

    if (showIndex === index) {
      setShowIndex(null); // close if same index is clicked again
    } else {
      setShowIndex(index); // open new one
    }
  };
  return (
    <div>
      <div className=" px-[25] w-6/12 m-auto shadow-2xl py-7  bg-gray-100 rounded-3xl">
        <div
          onClick={showItemHandler}
          className=" flex justify-between cursor-pointer"
        >
          <span className=" text-2xl font-bold">{titles.card.card.title}</span>

          <span
            className="fi fi-rs-angle-small-down"
            style={{ fontSize: "25px" }}
          >
            {" "}
          </span>
        </div>

        {showItem ? <Items item={titles.card.card.itemCards} /> : <Items />}
      </div>
    </div>
  );
};

export default Itemcategories;
