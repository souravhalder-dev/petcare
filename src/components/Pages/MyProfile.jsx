import React, { useContext } from "react";
import { AuthContext } from "../AouthContex/AouthContex";

const MyProfile = () => {
  const { user } = useContext(AuthContext);
  console.log(user);
  return <div>My Profile</div>;
};

export default MyProfile;
