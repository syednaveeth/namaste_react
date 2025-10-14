import { useRouteError } from "react-router";

const Error = () => {
  const error = useRouteError();
  console.log(error);
  return (
    <>
      <h1>oops Something Error </h1>
      <h2>status:{error.status}</h2>
      <h2>Error Name:{error.statusText}</h2>
      <h2>Error Message {error.data}</h2>
    </>
  );
};

export default Error;
