import React from "react";
import { useLoaderData } from "react-router";
import PetCard from "./PetCard";
import MeetTipes from "./MeetTipes";
import MeetOurVets from "./MeetOurVets";
import Choose from "./Choose";

const Home = () => {
  const datas = useLoaderData();

  const pets = datas.slice(0, 6);

  return (
    <div>
      <div className="grid md:grid-cols-3 pt-5 grid-cols-1 gap-3 w-11/12 mx-auto">
        {pets.map((data) => (
          <PetCard key={data.serviceId} data={data} />
        ))}
      </div>

      {/* Section 1 */}
      <section className="w-11/12 mx-auto pt-20">
        <MeetTipes />
      </section>

      {/* Section 2 */}
      <section className="w-11/12 mx-auto pt-20">
        <MeetOurVets />
      </section>
      <section className="w-11/12 mx-auto pt-20">
        <Choose></Choose>
      </section>
    </div>
  );
};

export default Home;
