import React from "react";

function RightSide({ result }) {
  return (
    <div className="bg-green-950 text-white p-4 rounded-bl-[100px]">
      {result ? (
        <h1>{result}</h1>
      ) : (
        <div className="h-full flex items-center p-2 text-lg">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Architecto
            debitis beatae modi mollitia necessitatibus nisi? Nisi ipsam quis
            animi quae.
          </p>
        </div>
      )}
    </div>
  );
}

export default RightSide;
