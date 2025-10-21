"use client";

import { useState } from "react";

const LeftSide = ({ setResult }) => {
  const [data, setData] = useState({
    amount: 0,
    term: 0,
    interestRate: 0,
  });
  const [calcType, setCalcType] = useState(null);

  function calcRepayment() {
    const { amount, term, interestRate } = data;
    const interest = (amount * interestRate * term) / 100;
    const repayment = amount + interest;
    setResult(repayment);
  }
  function calcInterest() {
    const { amount, term, interestRate } = data;
    const interest = (amount * interestRate * term) / 100;
    setResult(interest);
  }

  return (
    <form
      className="p-5 flex flex-col gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        if (calcType == "repayment") {
          calcRepayment();
        } else {
          calcInterest();
        }
      }}
    >
      <div className="flex items-center-safe justify-between">
        <h1 className="text-lg ">Mortgage Calculator</h1>
        <button type="reset">clear all</button>
      </div>
      <input
        required
        type="number"
        className="border w-full p-4 rounded-lg border-gray-500"
        placeholder="mortgage amount"
        value={data.amount || ""}
        onChange={(e) => {
          setData({ ...data, amount: Number(e.target.value) });
        }}
      />
      <input
        required
        type="number"
        className="border w-full p-4 rounded-lg border-gray-500"
        placeholder="mortgage Term"
        value={data.term || ""}
        onChange={(e) => {
          setData({ ...data, term: Number(e.target.value) });
        }}
      />
      <input
        required
        type="number"
        className="border w-full p-4 rounded-lg border-gray-500"
        placeholder="Interest Rate"
        value={data.interestRate || ""}
        onChange={(e) => {
          setData({ ...data, interestRate: Number(e.target.value) });
        }}
      />
      <div
        className="flex gap-2 border p-4 rounded-lg"
        onClick={() => {
          setCalcType("repayment");
        }}
      >
        <input
          required
          type="radio"
          name="mortgage type"
          id=""
          className="w-8"
          checked={calcType == "repayment"}
        />
        <p>Repayment</p>
      </div>
      <div
        className="flex gap-2 border p-4 rounded-lg"
        onClick={() => {
          setCalcType("interest");
        }}
      >
        <input
          required
          type="radio"
          name="mortgage type"
          id=""
          checked={calcType == "interest"}
          className="w-8"
        />
        <p>Interest only</p>
      </div>
      <button className="w-70 bg-green-400 text-white font-semibold p-4 rounded-full self-center">
        Calculate repayment
      </button>
    </form>
  );
};

export default LeftSide;
