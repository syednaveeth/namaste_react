import React, { Fragment, use } from "react";
import React from "react";

class UserClass extends React.Component {
  constructor(props) {
    super(props);
    {
      this.state = {
        user: {},
      };
    }
  }
  async componentDidMount() {
    const getapi = await fetch("https://api.github.com/users/syednaveeth");

    const jsondata = await getapi.json();

    /*     console.log(jsondata); */
    this.setState({
      user: jsondata,
    });
  }

  render() {
    const { login, id, avatar_url } = this.state.user;
    return (
      <Fragment>
        <h1>github User Data </h1>
        <h1> user name: {login}</h1>
        <h1> user ID: {id}</h1>
        <img src={avatar_url} />
      </Fragment>
    );
  }
}

export default UserClass;
