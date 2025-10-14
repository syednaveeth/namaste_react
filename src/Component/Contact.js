const Contact = () => {
  return (
    <div className=" text-2xl text-center ">
      {" "}
      <h1> Contact Paga is loading </h1>
      <form className=" flex-wrap   ">
        <input
          type="text"
          className="boder border-black rounded-xl  m-10"
          placeholder="Enter your name :"
        />
        <input
          type="text"
          className="boder border-black rounded-xl m-10"
          placeholder=" enter your  message  here  "
        />

        <button className=" border rounded-xl p-2 m-10"> Submit</button>
      </form>
    </div>
  );
};

export default Contact;
