import React from 'react';
import pet2 from '../../../../assets/pet3.jpg';

const Inspiration = () => {
  const reasons = [
    {
      title: "Change a Life, Save a Life",
      desc: "Every adoption is a life-changing experience. By choosing to adopt, you not only provide a loving home for a pet in need but also save them from the uncertainties of life in a shelter."
    },
    {
      title: "Unconditional Love",
      desc: "There's nothing quite like the love and companionship of a pet. Adopted animals often develop an unparalleled bond with their new families, offering loyalty and gratitude beyond words."
    },
    {
      title: "Endless Variety",
      desc: "Whether you're looking for a playful pup, a sophisticated senior, or a charming cat, our diverse range of adoptable pets ensures that there's a perfect companion for everyone."
    }
  ];

  return (
    <div className="flex flex-col items-center w-11/12 lg:w-9/12 mx-auto py-16">
      <div className="flex flex-col-reverse lg:flex-row items-center gap-10">
        <div className="flex-1 p-6">
          <p className="text-xl mb-3">
            <span className="text-3xl font-bold text-blue-600">Find Your Perfect Companion: Adopt, Don't Shop</span>
          </p>
          <p className="text-lg mb-3 font-medium">Welcome to a World of Unconditional Love</p>
          <p className="text-gray-700">
            At FourPow, we believe in the transformative power of pet adoption. Each day, countless animals are patiently waiting for their forever homes, and we invite you to be a part of their incredible journey.
          </p>
        </div>
        <div className="flex-1">
          <img src={pet2} alt="Adoptable Pet" className="rounded-3xl shadow-2xl w-full object-cover" />
        </div>
      </div>

      <h2 className="text-3xl font-extrabold text-center my-12 text-blue-600">Why Adopt?</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {reasons.map((item, idx) => (
          <div
            key={idx}
            className="bg-gradient-to-r from-pink-300 via-pink-200 to-pink-300 p-6 rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
          >
            <h3 className="font-bold text-xl mb-2 text-white">{item.title}</h3>
            <p className="text-white/90">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Inspiration;
