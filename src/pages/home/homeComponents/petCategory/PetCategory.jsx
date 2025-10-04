/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";

const PetCategory = ({ card }) => {
  return (
    <div className="group flex justify-center">
      <div className="overflow-hidden rounded-2xl shadow-xl transform transition-all duration-500 hover:scale-105 hover:shadow-2xl w-80">
        {/* Image */}
        <div className="relative h-72 overflow-hidden rounded-t-2xl">
          <img
            src={card.image}
            alt={card.category}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>

        {/* Category Name */}
        <div className="p-6 text-center bg-white">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{card.category}</h2>
          <Link to={`/catagorized_pets/${card.category}`}>
            <button className="w-full py-3 bg-gradient-to-r from-[#087393] to-[#00bcd4] text-white font-semibold rounded-lg shadow-lg hover:from-[#ff0000] hover:to-[#ff6347] transition-colors duration-300">
              See More
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PetCategory;
