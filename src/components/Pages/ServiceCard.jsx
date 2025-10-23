import React from "react";
import toast from "react-hot-toast";

const ServiceCard = ({ data }) => {
  const handleBook = () => {
    toast.success("Book success! 👏");
  };

  return (
    <div className="card bg-base-100 shadow-sm">
      <figure className="overflow-hidden">
        <img
          className="w-[400px] h-full object-cover"
          src={data.image}
          alt={data.serviceName || "Service"}
        />
      </figure>

      <div className="card-body">
        <h2 className="card-title">{data.serviceName}</h2>

        <div className="flex justify-between items-center">
          <p>Rating: {data.rating}</p>
          <p>Price: ${data.price}</p>
        </div>

        <p className="text-sm text-gray-600">{data.description}</p>

        <div className="card-actions justify-end">
          <button onClick={handleBook} className="btn btn-primary">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
