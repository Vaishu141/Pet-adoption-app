import React from 'react';
import action from '../../../../assets/adoptme.png';
import { BiSolidDonateHeart } from "react-icons/bi";

const Action = () => {
    return (
        <section className="relative py-20 px-4 sm:px-6 lg:px-20 bg-gradient-to-r from-blue-100 via-blue-50 to-blue-100 overflow-hidden">
            
            {/* Diagonal stripe overlay */}
            <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,#60a5fa33,#60a5fa33 10px,#3b82f6 10px,#3b82f6 20px)] opacity-20 pointer-events-none"></div>

            <div className="relative flex flex-col md:flex-row items-center justify-between gap-12">
                
                {/* Image */}
                <div className="md:w-1/2 flex justify-center">
                    <img src={action} alt="Adopt a Pet" className="w-10/12 rounded-xl shadow-2xl" />
                </div>

                {/* Text and CTA */}
                <div className="md:w-1/2 text-center md:text-left space-y-6">
                    <hr className="border-blue-400 w-24 mx-auto md:mx-0" />
                    <p className="text-5xl md:text-6xl font-extrabold text-blue-700">
                        Save A Pet
                    </p>
                    <div className="flex items-center justify-center md:justify-start gap-4">
                        <p className="text-3xl font-semibold text-blue-800">DONATE NOW</p>
                        <BiSolidDonateHeart className="w-12 h-12 text-blue-500 animate-pulse" />
                    </div>
                    <hr className="border-blue-400 w-24 mx-auto md:mx-0" />
                    <p className="text-gray-700 max-w-md mx-auto md:mx-0">
                        Your contribution can change the life of a shelter pet. Every donation helps provide food, medical care, and a loving home.
                    </p>
                    <button className="mt-4 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-lg transition-all">
                        Donate Now
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Action;
