import { useEffect, useState } from "react";
import { ResApi } from "./constants";

function useRestaurantItem(resId) {
  const [newjsondata, setNewjsondata] = useState(null);

  useEffect(() => {
    getApiData();
  }, []);

  async function getApiData() {
    const apidata = await fetch(
      ResApi + resId + "&catalog_qa=undefined&submitAction=ENTER"
    );
    const jsondata = await apidata.json();

    setNewjsondata(jsondata.data);
  }

  return newjsondata;
}

export default useRestaurantItem;
