"use client";
import "./PageTransition.scss";

const NUMBER_OF_STRIPES = 200;

export default function PageTransition() {
  const getRandomProps = () => ({
    animationDelay: `${Math.random() * 0.5}s`,
    animationDuration: `${Math.random() * 0.3 + 0.5}s`,
    background: "#000",
    width: `${110 / NUMBER_OF_STRIPES}%`,
  });
  return (
    <div className={"root"}>
      {new Array(NUMBER_OF_STRIPES).fill(0).map((_, index) => (
        <div
          key={index}
          className={"transitionStripe"}
          style={getRandomProps()}
        />
      ))}
    </div>
  );
}
