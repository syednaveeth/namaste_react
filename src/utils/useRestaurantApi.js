async function useRestaurantApi() {
  const data = await fetch(
    "https://corsproxy.io/https://www.swiggy.com/dapi/restaurants/list/v5?lat=13.073323&lng=80.123188&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
  );
  const jsondata = await data.json();

  return jsondata;
}

export default useRestaurantApi;
