import UserClass from "./UserClass";
import UserContext from "../utils/UserContext";
import React from "react";

class About extends React.Component {
  constructor(props) {
    super(props);
  }

  componentDidMount() {}

  render() {
    return (
      <>
        <h1> About page is Loded</h1>
        <UserClass data={"syed is here"} />

        <div>
          {" "}
          <UserContext.Consumer>
            {({ userdata }) => <h1> {userdata} </h1>}
          </UserContext.Consumer>
        </div>
      </>
    );
  }
}

export default About;
