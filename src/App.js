import { useState } from "react";
import Button from "./Button";
import Profile from "./Profile";

export default function App() {
  const [isShown, setIsShown] = useState(false);

  const handleClick = (event) => {
    setIsShown((current) => !current);
  };

  return (
    <div>
      <button onClick={handleClick}> Click To see\unsee</button>

      {isShown && <Profile></Profile>}

      {isShown && (
        <div>
          <h2>Some content here</h2>
        </div>
      )}
    </div>
  );
}
