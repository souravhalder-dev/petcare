import React from "react";
import { useLoaderData } from "react-router";
import ServiceCard from "./ServiceCard"; // ✅ import your service card component

const Services = () => {
  const datas = useLoaderData();
  console.log(datas);

  return (
    <div className="grid md:grid-cols-3 grid-cols-1 gap-4 w-11/12 mx-auto py-8">
      {datas.map((data) => (
        <ServiceCard key={data.id} data={data} />
      ))}
    </div>
  );
};

export default Services;
