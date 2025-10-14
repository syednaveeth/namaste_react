import Shimmer from "./Shimmer";
import { useParams } from "react-router";
import useRestaurantItem from "../utils/useRestaurantItem";
import Itemcategories from "./Itemcategories";
import { useState } from "react";

const RestaurantItem = () => {
  const [showIndex, setShowIndex] = useState();
  const { resId } = useParams();
  const newjsondata = useRestaurantItem(resId); //if you want to create a custum Hook one think have to mind what is input of hook and  what is output of Hook

  if (newjsondata === null) return <Shimmer />;
  //const name = newjsondata?.cards?.[2]?.card?.card?.info
  const { name, city } = newjsondata?.cards?.[2]?.card?.card?.info;
  /*  const { name } = {};
✅ That works fine, and just sets name = undefined (instead of crashing).  //itemCards?.[0]?.card?.info;
 */

  const nameofitem =
    newjsondata.cards[4].groupedCard.cardGroupMap.REGULAR.cards[2].card.card
      .itemCards;

  const itemcategories =
    newjsondata?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards;

  const itemcategorititle = itemcategories.filter(
    (itemcategori) =>
      itemcategori?.card?.card?.["@type"] ===
      "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
  );
  //console.log(itemcategorititle);
  return (
    <>
      <h1 className="text-3xl ... text-center  font-bold   pt-[30] mb-[15] ">
        {name}
      </h1>

      {itemcategorititle.map((title, index) => (
        <Itemcategories
          showItem={index === showIndex ? true : false}
          titles={title}
          key={index}
          index={index}
          showIndex={showIndex}
          setShowIndex={setShowIndex}
        />
      ))}
    </>
  );
};
export default RestaurantItem;
