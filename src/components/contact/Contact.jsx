import { useRef, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
import contact from '../../assets/contact.jpg';

const Contact = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_9q2dnan', 'template_4g8zlzm', form.current, 'eFsOrcFwb7oeD_oO1')
      .then(
        (result) => {
          console.log(result.text);
          toast.success('Email Sent Successfully', {
            position: toast.POSITION.TOP_RIGHT,
            autoClose: 6000,
            theme: 'colored',
          });
          e.target.reset();
        },
        (error) => {
          console.error(error.text);
          toast.error('Failed to send email', {
            position: toast.POSITION.TOP_RIGHT,
            autoClose: 6000,
            theme: 'colored',
          });
        }
      );
  };

  return (
    <section id="contact" className="section mt-20 lg:mb-20 mb-40 min-h-screen flex flex-col items-center">
      <h1 className="text-4xl font-bold text-center my-16 text-black">GET IN TOUCH</h1>

      <div className="flex flex-col lg:flex-row gap-10 items-center justify-center">
        {/* Image */}
        <div data-aos="zoom-in-up">
          <img src={contact} alt="Contact" className="w-96 rounded-xl shadow-lg" />
        </div>

        {/* Contact Form */}
        <div className="relative flex flex-col bg-white shadow-md w-96 rounded-xl">
          <div
            data-aos="fade-up"
            className="grid place-items-center mx-4 mb-4 -mt-6 h-28 rounded-xl bg-[#D52B5C] shadow-lg text-white"
          >
            <h3 className="text-3xl font-semibold">Send Message</h3>
          </div>

          <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-4 p-6">
            {/* Email */}
            <div className="relative h-11 w-full">
              <input
                type="email"
                name="from_email"
                placeholder=" "
                required
                className="w-full h-full px-3 py-3 border rounded-md text-gray-700 bg-transparent peer placeholder-transparent focus:border-2 focus:border-[#D52B5C] focus:outline-none"
              />
              <label className="absolute left-3 -top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:-top-2 peer-focus:text-sm peer-focus:text-[#D52B5C]">
                Email
              </label>
            </div>

            {/* Name */}
            <div className="relative h-11 w-full">
              <input
                type="text"
                name="from_name"
                placeholder=" "
                required
                className="w-full h-full px-3 py-3 border rounded-md text-gray-700 bg-transparent peer placeholder-transparent focus:border-2 focus:border-[#D52B5C] focus:outline-none"
              />
              <label className="absolute left-3 -top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:-top-2 peer-focus:text-sm peer-focus:text-[#D52B5C]">
                Name
              </label>
            </div>

            {/* Message */}
            <textarea
              name="message"
              placeholder="Write Your Message"
              required
              className="w-full border rounded-md p-3 text-gray-700 focus:border-2 focus:border-[#D52B5C] focus:outline-none"
            ></textarea>

            <input
              type="submit"
              value="Send"
              className="w-full bg-[#D52B5C] text-white font-bold py-3 rounded-full cursor-pointer hover:bg-[#c12753] transition-all"
            />
          </form>
        </div>
      </div>

      <ToastContainer />
    </section>
  );
};

export default Contact;
