import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import LandingPage from "./LandingPage.jsx";
import { UserCard } from "./UserCard.jsx";
import { UserInfo } from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <UserCard>
      <UserInfo name="Ismail" email="I@gmail.com" password="Is" />
    </UserCard>
    <UserCard color="blue">Hello World!</UserCard>
    <UserCard color="blue">dfghjk,.lkjhgfdssfg</UserCard>
  </StrictMode>,
);
