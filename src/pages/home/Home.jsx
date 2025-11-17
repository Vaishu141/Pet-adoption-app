import { useEffect, useState } from 'react';
import Navbar from '../../shared/navbar/Navbar';
import AboutUs from './homeComponents/aboutus/AboutUs';
import Action from './homeComponents/action/Action';
import Banner from './homeComponents/banner/Banner';
import Inspiration from './homeComponents/inspiration/Inspiration';
import PetCategory from './homeComponents/petCategory/PetCategory';
import Footer from '../../shared/footer/Footer';
import Contact from '../../components/contact/Contact';
import useAxiosPublic from '../../hooks/useAxiosPublic';

const Home = () => {
  const axiosPublic = useAxiosPublic();
  const [petsCategory, setPetsCategory] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axiosPublic.get('/PetCategory');
        setPetsCategory(response.data);
      } catch (error) {
        console.error("Error fetching pets category:", error);
      }
    };
    
    fetchCategories();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-50">
      {/* Navbar */}
      <div className="sticky top-0 z-50 backdrop-blur-md bg-white/80 shadow-md">
        <Navbar />
      </div>

      {/* Hero Banner */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-blue-50/60 pointer-events-none"></div>
        <Banner />
      </div>

      {/* Pet Categories */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-300/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-sky-300/20 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto relative z-10 text-center mb-16">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-gradient-to-r from-blue-500 to-sky-500 text-white text-sm font-semibold rounded-full shadow-lg">
              FIND YOUR COMPANION
            </span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-sky-600 to-cyan-600 mb-6">
            Discover Your Perfect Pet Friend
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Browse a variety of pets looking for loving homes. Adopt, care, and create lifelong memories together.
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 lg:gap-12 relative z-10">
          {petsCategory.map(card => (
            <div
              key={card._id}
              className="group relative transform transition-all duration-500 hover:-translate-y-2"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-sky-400 rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500"></div>
              <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-blue-100/50 group-hover:border-blue-300/50 transition-all duration-300">
                <PetCategory card={card} />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 flex justify-center gap-2">
          <div className="w-2 h-2 rounded-full bg-blue-400"></div>
          <div className="w-2 h-2 rounded-full bg-sky-400"></div>
          <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
        </div>
      </section>

      {/* Action Section */}
      <section className="relative py-16 bg-gradient-to-r from-blue-500 via-sky-500 to-cyan-500">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMTAgMjAgYzAgNSA0IDEwIDEwIDEwcyAxMC01IDEwLTEwLTQtMTAtMTAtMTAgLTEwIDUtMTAgMTB6IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9Ii4wNSIvPjwvc3ZnPg==')] opacity-30"></div>
        <div className="relative z-10">
          <Action />
        </div>
      </section>

      {/* Inspiration Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-64 h-64 bg-blue-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-20 w-64 h-64 bg-sky-200/30 rounded-full blur-3xl"></div>
        <div className="relative z-10">
          <Inspiration />
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 bg-gradient-to-br from-blue-100 via-sky-50 to-cyan-100 relative">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_center,_#3b82f6_1px,_transparent_1px)] bg-[size:20px_20px]"></div>
        <div className="relative z-10">
          <AboutUs />
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm font-semibold rounded-full shadow-lg">
                GET IN TOUCH
              </span>
            </div>
            <h2 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 mb-6">
              We’re Here to Help
            </h2>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto">
              Questions about adoption or volunteering? Connect with our team and get all the support you need.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12 border border-blue-100">
            <Contact />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIyIiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9Ii4wMyIvPjwvc3ZnPg==')] opacity-50"></div>
        <div className="relative z-10">
          <Footer />
        </div>
      </footer>
    </div>
  );
};

export default Home;
