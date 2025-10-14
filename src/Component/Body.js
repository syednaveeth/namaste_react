import RestaurantCard, { PromotedRestarent } from "./RestaurantCard";
import { useState, useEffect, useContext } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router";
import useOnlineStatus from "../utils/useOnlineStatus";
import useRestaurantApi from "../utils/useRestaurantApi";
import UserContext from "../utils/UserContext";

const Body = () => {
  const [searchText, setSearchText] = useState(" ");
  const [newres, setnewres] = useState([]);
  const [filterRestaurants, setFilterRestaurants] = useState([]);

  const { setUser, userdata } = useContext(UserContext);

  useEffect(() => {
    getaapi();
  }, []);

  async function getaapi() {
    const jsondata = await useRestaurantApi();

    //console.log(jsondata);
    setnewres(
      jsondata?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants
    );

    //console.log(jsondata);
    setFilterRestaurants(
      jsondata?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants
    );
  }
  const PromotedRestarentdata = PromotedRestarent(RestaurantCard);
  const OnlineStatus = useOnlineStatus();

  if (OnlineStatus === false)
    return <h1> Your In offline Now Check Your Internet </h1>;

  if (newres.length === 0) return <Shimmer />;

  return (
    <div className="body">
      <div className=" flex justify-center p-10">
        <div className="  ">
          <input
            className=" rounded-l-2xl rounded-r-2xl border w-100 h-8 "
            type="text"
            value={searchText}
            onChange={(event) => {
              setSearchText(event.target.value);
            }}
          />
          <button
            className=" pl-1 pr-1 pt-1  pb-1 text-lg ...  ml-10 rounded-l-2xl  rounded-r-2xl  border border-black text-black hover:bg-black hover:text-white transition duration-300 border-none "
            onClick={() => {
              const searchedtext = newres.filter((res) =>
                res.info.name
                  .toLowerCase()
                  .replace(/\s+/g, "")
                  .includes(searchText.toLowerCase().replace(/\s+/g, ""))
              );
              setFilterRestaurants(searchedtext);
            }}
          >
            search
          </button>
        </div>
        <button
          className="  pl-1 pr-1 pt-1  pb-1  text-lg ...  ml-20  rounded-l-2xl  rounded-r-2xl  border border-black text-black hover:bg-black hover:text-white transition duration-300 border-none  "
          onClick={() => {
            let data = newres.filter((res) => res.info.avgRating > 4.5);

            setFilterRestaurants(data);
          }}
        >
          Top Ratedrestarent
        </button>{" "}
        {/*  <input
          className=" border border-black"
          type="text"
          value={userdata}
          onChange={(data) => setUser(data.target.value)}
        />{" "} */}
      </div>

      <div className=" flex flex-wrap justify-center">
        {filterRestaurants.map((newres) => (
          <Link to={"/restaurantItem/" + newres.info.id} key={newres.info.id}>
            {newres.info.avgRatingString > 4.5 ? (
              <PromotedRestarentdata restra={newres} />
            ) : (
              <RestaurantCard restra={newres} />
            )}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;
