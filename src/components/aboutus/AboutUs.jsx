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
          toast.success('Email Sent Successfully!', {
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
      <h1 className="text-4xl font-bold text-center my-16 gradient-text">GET IN TOUCH</h1>

      <div className="flex flex-col lg:flex-row gap-12 items-center justify-center">
        {/* Image */}
        <div data-aos="zoom-in-up">
          <img src={contact} alt="Contact" className="w-80 rounded-xl shadow-lg" />
        </div>

        {/* Contact Form */}
        <div className="bg-white rounded-xl shadow-md w-80 p-6" data-aos="fade-up">
          <h3 className="text-3xl font-semibold text-center text-white bg-pink-500 rounded-xl py-4 mb-6">
            Send Message
          </h3>

          <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-4">
            <input
              type="email"
              name="from_email"
              placeholder="Email"
              required
              className="input-field"
            />
            <input
              type="text"
              name="from_name"
              placeholder="Name"
              required
              className="input-field"
            />
            <textarea
              name="message"
              placeholder="Write Your Message"
              required
              className="textarea-field"
            ></textarea>

            <input
              type="submit"
              value="Send"
              className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 rounded-full cursor-pointer transition-all"
            />
          </form>
        </div>
      </div>

      <ToastContainer />
    </section>
  );
};

export default Contact;
