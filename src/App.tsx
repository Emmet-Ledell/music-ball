import React from "react";

import { useState, useEffect, useRef } from "react";
import { useBall } from "./useBall";

function SelectionBox({ value }: { value: string }) {
  return (
    <div className="p-4 rounded-lg border border-black bg-green-500 cursor-pointer">
      {value}
    </div>
  );
}
function NoteSelector() {
  return (
    <div className="absolute right-0 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center">
      <SelectionBox value={"Nugget"} />
      <SelectionBox value={"Nugget"} />
      <SelectionBox value={"Nugget"} />
      <SelectionBox value={"Nugget"} />
    </div>
  );
}

function Ball({
  initialx,
  initialy,
  initialXVel,
  initialYVel,
  radius,
}: {
  initialx: number;
  initialy: number;
  initialXVel: number;
  initialYVel: number;
  radius: number;
}) {
  const note = Math.floor(Math.random() * 7);

  const { xPos, yPos, setFlag } = useBall(
    initialx,
    initialy,
    initialXVel,
    initialYVel,
    note,
    radius
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "Enter") {
        setFlag((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setFlag]);

  return (
    <div
      className="rounded-full border border-black absolute"
      style={{
        left: xPos,
        top: yPos,
        height: `${radius}px`,
        width: `${radius}px`,
      }}
    ></div>
  );
}

// // Get a reference to the div element
// const myDiv = document.getElementById('myDiv');

// // Get the DOMRect object
// const rect = myDiv.getBoundingClientRect();

// // Access the boundary properties
// const top = rect.top;       // Distance from the top of the viewport to the top of the div
// const left = rect.left;     // Distance from the left of the viewport to the left of the div
// const right = rect.right;   // Distance from the left of the viewport to the right of the div
// const bottom = rect.bottom; // Distance from the top of the viewport to the bottom of the div
// const width = rect.width;   // Width of the div, including padding and border
// const height = rect.height; // Height of the div, including padding and border
// const x = rect.x;           // Alias for left
// const y = rect.y;           // Alias for top
export function App() {
  const maxVelocity = 10;
  const boxSize = 1000;

  const boundaryBoxRef = useRef<HTMLDivElement>(null);

  const [boundaries, setBoundaries] = useState({
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: 0,
    height: 0,
  });

  useEffect(() => {
    if (boundaryBoxRef.current) {
      const rect = boundaryBoxRef.current.getBoundingClientRect();
      setBoundaries({
        top: rect.top,
        left: rect.left,
        right: rect.right,
        bottom: rect.bottom,
        width: rect.width,
        height: rect.height,
      });
    }
  }, []);

  const [number, setNumber] = useState<(string | number)[]>(["1"]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      console.log(e);
      if (e.code === "KeyP") {
        console.log("balls");
        setNumber((prev) => [...prev, 1]);
      }
      console.log(e.code);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="bg-blue-500 overflow overflow-auto">
      <div
        id="boundary_box"
        ref={boundaryBoxRef}
        className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 items-center left-1/2 border border-black h-16 w-16"
        style={{
          height: `${boxSize}px`,
          width: `${boxSize}px`,
        }}
      ></div>
      <div className=" text-2xl flex justify-between">
        lmasdasdnao
        <button
          onClick={() => {
            setNumber([]);
          }}
          className="bg-green-100  cursor-pointer"
        >
          clear
        </button>
      </div>
      {number.map((_, i) => (
        <Ball
          key={i}
          initialx={boundaries.left}
          initialy={boundaries.top}
          initialXVel={
            Math.random() * (maxVelocity - -maxVelocity) + -maxVelocity
          }
          initialYVel={
            Math.random() * (maxVelocity - -maxVelocity) + -maxVelocity
          }
          radius={100}
        />
      ))}
      {boundaries.top},<div>{boundaries.left}</div>
      <div>{boundaries.right}</div>
      <div>{boundaries.bottom}</div>
      <div>{boundaries.width}</div>
      <div>{boundaries.height}</div>
      <NoteSelector />
    </div>
  );
}

export default App;
