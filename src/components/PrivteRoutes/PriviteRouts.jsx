import React, { useContext } from "react";
import { AuthContext } from "../AouthContex/AouthContex";
import { Navigate } from "react-router";

const PriviteRouts = ({ children }) => {
  const { user } = useContext(AuthContext);
  if (user) {
    return children;
  }

  return <Navigate to={"/login"}></Navigate>;
};

export default PriviteRouts;
