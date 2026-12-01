import { useNavigate } from "react-router-dom";
import Board from "../components/board";
import { useLocation } from "react-router-dom";
import { ARCANOS } from "../data/arcanos.js";
import { useState } from "react";

export default function Reading() {
  const navigate = useNavigate();
  const location = useLocation();
  const selectedReadType = location.state?.readType ?? null;
  if (!selectedReadType) {
    navigate("/all-cards");
  }

  const cardQuantity = selectedReadType === "diary" ? 1 : 3;
  const randomCards = [...ARCANOS].sort(() => Math.random() - 0.5).slice(0, cardQuantity);

  return (
    <>
      <div className="flex flex-col items-center">
        <Board type={selectedReadType} data={randomCards} />
      </div>
    </>
  );
}
