import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "../app/store";

function test() {
  const user = useSelector((state: RootState) => state.user);

  return (
    <div>
      <h3>Name: {user.name}</h3>
      <p>Email: {user.email}</p>
      <p>Token: {user.token}</p>
    </div>
  );
}

export default test;
