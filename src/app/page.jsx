"use client";
import LeftSide from "@/components/LeftSide";
import RightSide from "@/components/RightSide";
import React, { useState } from "react";

const Page = () => {
  const [result, setResult] = useState(null);
  return (
    <div className="w-full h-screen flex items-center justify-center">
      <div className="w-full flex *:w-1/2  max-w-220 border h-fit  rounded-lg">
        <LeftSide setResult={setResult} />
        <RightSide result={result} />
      </div>
    </div>
  );
};

export default Page;
