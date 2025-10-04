import React, { useEffect, useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FcGoogle } from 'react-icons/fc';
import swal from 'sweetalert';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Navbar from '../../shared/navbar/Navbar';
import { AuthContext } from '../../components/providers/AuthProvider';
import useAxiosPublic from '../../hooks/useAxiosPublic';

import logincat from '../../assets/logincat.jpg';

const Login = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const { googleSignIn, signIn } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const axiosPublic = useAxiosPublic();

  const handleGoogle = () => {
    googleSignIn()
      .then((result) => {
        const userInfo = {
          email: result.user?.email,
          name: result.user?.displayName,
          photoURL: result.user?.photoURL,
          role: 'User'
        };

        axiosPublic.post('/users', userInfo).then(() => {
          swal("Hurray!", "You Have Logged in Successfully", "success");
          const destination = location.state || '/';
          navigate(destination);
        });
      })
      .catch((error) => console.error(error));
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = form.get('email');
    const password = form.get('password');

    signIn(email, password)
      .then(() => {
        swal("Hurray!", "You Have Logged in Successfully", "success");
        e.target.reset();
        navigate(location?.state || '/');
      })
      .catch(() => {
        toast.error('Incorrect Email or Password', {
          position: toast.POSITION.TOP_RIGHT,
          autoClose: 6000,
          theme: "colored"
        });
      });
  };

  return (
    <div>
      <Navbar />

      <div className="min-h-screen bg-base-200 flex flex-col items-center">
        {/* Heading */}
        <div className="text-center mt-14 pt-10">
          <h4 className="text-5xl font-bold text-black">
            Log<span className="text-pink-600">in</span>
          </h4>
          <p className="mt-1 text-base font-normal text-warning">
            Enter your details to login.
          </p>
        </div>

        {/* Hero Section */}
        <div className="hero flex flex-col lg:flex-row mt-10 w-full px-4 lg:px-16">
          {/* Image */}
          <div className="w-full lg:w-6/12 relative rounded-lg h-80 lg:h-auto mb-10 lg:mb-0">
            <img src={logincat} alt="Login Cat" className="w-full h-full object-cover rounded-lg" />
            <div className="absolute inset-0 bg-black opacity-50 rounded-lg"></div>
            <p className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-center text-sm lg:text-3xl">
              Welcome to <span className="text-pink-600 px-2 py-1 rounded-md font-bold lg:text-4xl text-xl">Four Pows</span> Pet Adopting Center. <br />
              Login to Explore our Website
            </p>
          </div>

          {/* Login Form */}
          <div className="w-full lg:w-6/12 bg-white p-6 rounded-lg shadow-md">
            <form className="flex flex-col gap-6" onSubmit={handleLogin}>
              <input
                type="email"
                name="email"
                placeholder="Email"
                className="p-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                className="p-4 border rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                required
              />
              <p className="text-sm text-right text-black">Forgot your password?</p>
              <button
                type="submit"
                className="bg-pink-600 text-white py-3 rounded-lg font-bold hover:bg-pink-700 transition-colors"
              >
                Log in
              </button>
            </form>

            <p className="text-center my-4">OR</p>

            <button
              onClick={handleGoogle}
              className="flex items-center justify-center gap-2 w-full bg-warning text-white py-3 rounded-lg font-bold hover:bg-orange-500 transition-colors"
            >
              <FcGoogle className="w-6 h-6" />
              Continue with Google
            </button>

            <p className="text-center mt-4">
              Don't have an account?{' '}
              <Link to="/register" className="text-pink-600 font-bold">
                Register
              </Link>
            </p>
          </div>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
};

export default Login;
