import Navbar from '../../shared/navbar/Navbar';
import Footer from '../../shared/footer/Footer';
import AllPetsByCategoryCard from './AllPetsByCategoryCard';
import { useLoaderData } from 'react-router-dom';

const AllPetsByCategory = () => {
  const pets = useLoaderData();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {pets.length === 0 ? (
        <div className="flex flex-col items-center justify-center flex-1">
          <h2 className="text-3xl font-bold text-center mt-20">
            No available pets
          </h2>
        </div>
      ) : (
        <div className="flex-1">
          <h2 className="text-3xl font-bold text-center lg:my-10">
            Available Pets: {pets.length}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:mx-20 my-16">
            {pets.map((pet) => (
              <AllPetsByCategoryCard key={pet._id} book={pet} />
            ))}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default AllPetsByCategory;
