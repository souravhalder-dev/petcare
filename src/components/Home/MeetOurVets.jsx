import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectCoverflow } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";
import "animate.css";

const MeetOurVets = () => {
  const vets = [
    {
      id: 1,
      name: "Dr. Olivia Benson",
      specialization: "Small Animal Care Specialist",
      experience: "8 Years Experience",
      email: "olivia@pethealthcare.com",
      image: "https://i.postimg.cc/QM3Z2CfY/vet1.png",
    },
    {
      id: 2,
      name: "Dr. Ethan Cooper",
      specialization: "Veterinary Surgeon",
      experience: "10 Years Experience",
      email: "ethan@pethealthcare.com",
      image: "https://i.postimg.cc/NfzhhJ8y/vet2.png",
    },
    {
      id: 3,
      name: "Dr. Sophia Rivera",
      specialization: "Exotic Pets & Birds Specialist",
      experience: "6 Years Experience",
      email: "sophia@pethealthcare.com",
      image: "https://i.postimg.cc/fbCsx7hz/vet3.png",
    },
    {
      id: 4,
      name: "Dr. Liam Carter",
      specialization: "Nutrition & Wellness Expert",
      experience: "9 Years Experience",
      email: "liam@pethealthcare.com",
      image: "https://i.postimg.cc/0NbC4Mbf/vet4.png",
    },
  ];

  return (
    <section className="relative py-16 bg-gradient-to-b from-sky-50 via-white to-sky-100 overflow-hidden">
      {/* Animated background orbs */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-sky-200/40 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-sky-300/40 rounded-full blur-3xl animate-pulse" />

      <div className="relative max-w-6xl mx-auto text-center px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 animate__animated animate__fadeInDown">
          Meet Our Expert Vets
        </h2>
        <p className="text-gray-600 mb-12 animate__animated animate__fadeInUp animate__delay-1s">
          Our caring team of veterinarians is here to ensure your pets stay
          healthy, warm, and happy all winter long.
        </p>

        {/* Swiper carousel */}
        <Swiper
          modules={[Pagination, Autoplay, EffectCoverflow]}
          pagination={{ clickable: true }}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          effect="coverflow"
          grabCursor
          centeredSlides
          slidesPerView="auto"
          coverflowEffect={{
            rotate: 30,
            stretch: 0,
            depth: 150,
            modifier: 1.5,
            slideShadows: true,
          }}
          className="max-w-4xl mx-auto"
        >
          {vets.map((vet) => (
            <SwiperSlide
              key={vet.id}
              className="w-72 sm:w-80 md:w-96 animate__animated animate__zoomIn"
            >
              <div className="bg-white shadow-xl rounded-3xl overflow-hidden border border-sky-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={vet.image}
                    alt={vet.name}
                    className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">
                    {vet.name}
                  </h3>
                  <p className="text-sm text-sky-600 mb-1">
                    {vet.specialization}
                  </p>
                  <p className="text-sm text-gray-500">{vet.experience}</p>
                  <a
                    href={`mailto:${vet.email}`}
                    className="inline-block mt-3 text-sky-600 hover:text-sky-800 hover:underline transition"
                  >
                    {vet.email}
                  </a>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default MeetOurVets;
