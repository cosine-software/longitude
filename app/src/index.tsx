import React from "react";
import ReactDOM from "react-dom";
import { getItem, delItem } from "./lib/storage";
import Layout from "./components/layout";
import LogIn from "./components/login";
import EmptyLayout from "./components/empty-layout";
import routie from "./lib/routie";
import Loading from "./components/loading";

import HomeIndex from "./home/index";
import { getUser } from "./lib/model-loader";
import { UserModel } from "./lib/models";

const render = (jsx: any) =>
  ReactDOM.render(jsx, document.getElementById("root"));

const renderLoading = () =>
  render(
    <EmptyLayout>
      <Loading />
    </EmptyLayout>
  );

renderLoading();

routie("/", () => {
  const handleUpdate = (newUser: UserModel) => {
    user = newUser;
    doRender();
  };

  const doRender = () => {
    if (!user) {
      renderLogInPage();
      return;
    }
    render(
      <Layout menu="home">
        <HomeIndex user={user} onUpdate={handleUpdate} />
      </Layout>
    );
  };

  doRender();
});

const renderLogInPage = () =>
  render(
    <EmptyLayout>
      <LogIn onSuccess={loadUser} />
    </EmptyLayout>
  );

let user: UserModel | undefined;

const loadUser = async () => {
  try {
    user = await getUser();
    routie.reload();
    routie("/");
  } catch (e) {
    delItem("token");
    user = undefined;
    renderLogInPage();
  }
};

if (getItem("token")) {
  console.log("token found");
  loadUser();
} else {
  console.log("token not found");
  renderLogInPage();
}
