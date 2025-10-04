import { BsFillBarChartFill, BsFillBriefcaseFill } from 'react-icons/bs';
import { BiAtom } from 'react-icons/bi';

import contact from '../../../../assets/pets.jpg';
import aboutus from '../../../../assets/aboutus.jpg';

const AboutUs = () => {
  const features = [
    {
      icon: <BsFillBarChartFill className="text-5xl text-white" />,
      title: "Our Vision",
      description:
        "We envision a world where joyful barks and content purrs fill every home. Four Pows connects pets with loving families, creating happy, lifelong companions."
    },
    {
      icon: <BiAtom className="text-5xl text-white" />,
      title: "Our Mission",
      description:
        "Our mission is to rewrite the stories of furry friends, guiding them toward love and belonging. Every step of the adoption journey is celebrated."
    },
    {
      icon: <BsFillBriefcaseFill className="text-5xl text-white" />,
      title: "Our Core Values",
      description:
        "We cherish every wag, meow, and chirp. Our values center on compassion, inclusivity, and responsible pet ownership, fostering a community of unconditional love."
    }
  ];

  return (
    <section className="relative mt-20 bg-gray-50">
      {/* Background overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${contact})`, filter: 'brightness(0.3)' }}
      />
      <div className="relative z-10 py-24 px-4 sm:px-6 lg:px-16">
        {/* Heading */}
        <div className="text-center mb-16">
          <h3 className="text-blue-400 uppercase tracking-widest mb-2">Know About Us</h3>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">About Four Pows</h1>
          <p className="max-w-2xl mx-auto text-gray-200 text-lg">
            Connecting pets with loving homes and building a community where every animal is cherished.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-tr from-blue-500 via-blue-400 to-cyan-400 p-8 rounded-2xl shadow-lg transform transition duration-300 hover:scale-105 hover:shadow-2xl flex flex-col items-center text-center"
            >
              <div className="mb-4">{feature.icon}</div>
              <h2 className="text-xl md:text-2xl font-bold text-white mb-2">{feature.title}</h2>
              <p className="text-white/90">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Image Section */}
        <div className="mt-16 flex justify-center">
          <img
            src={aboutus}
            alt="About Us"
            className="w-full max-w-4xl rounded-3xl shadow-2xl object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
