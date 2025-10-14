import { useContext } from "react";
import UserContext from "../utils/UserContext";

const RestaurantCard = (props) => {
  const { restra } = props;
  const { userdata } = useContext(UserContext);

  const { name, cuisines, avgRating, cloudinaryImageId } = restra.info;
  const { slaString } = restra.info.sla;

  return (
    <div className="p-5 m-5 w-[250px]  rounded-2xl bg-gray-100 hover:bg-gray-300 hover:border-2 flex flex-col">
      <img
        className="rounded-2xl h-60 w-full object-cover"
        src={
          "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/" +
          cloudinaryImageId
        }
        alt={name}
      />
      <div className="flex flex-col space-y-1 mt-2">
        <h3 className="text-lg font-bold">{name}</h3>
        <h5 className="truncate">{cuisines.join(",")}</h5>
        <h5>{avgRating} ⭐</h5>
        <h5>{slaString}</h5>
        {/* <h5>{userdata}</h5> */}
      </div>
    </div>
  );
};

export const PromotedRestarent = (RestaurantCard) => {
  return (props) => {
    return (
      <div>
        <div className="bg-black text-white w-[100px] p-0 m-0 rounded-2xl text-center">
          promoted
        </div>
        <RestaurantCard {...props} />
      </div>
    );
  };
};

export default RestaurantCard;
