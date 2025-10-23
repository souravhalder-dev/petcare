import React, { use } from "react";
import TipsCard from "./TipsCard";
const meetData = fetch("./WinterCareTips.json")
  .then((res) => res.json())
  .catch((data) => console.log(data));

const MeetTipes = () => {
  const data = use(meetData);

  return (
    <div>
      <div>
        <h1 className="bg-amber-400 font-semibold text-4xl rounded-full mb-7 border border-b-cyan-600 p-6 text-center">
          Winter Care Tips for Pets
        </h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 ">
        {data.map((tCard) => (
          <TipsCard key={tCard.id} tCard={tCard}></TipsCard>
        ))}
      </div>
    </div>
  );
};

export default MeetTipes;
