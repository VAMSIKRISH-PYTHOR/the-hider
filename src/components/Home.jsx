import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-white">
      <div className="text-center p-10 bg-black bg-opacity-50 rounded-lg">
        <h1 className="text-6xl font-extrabold mb-4 animate-pulse">Steganography Master</h1>
        <p className="text-2xl mb-8">Your secrets are safe with us.</p>
        <Link to="/encode" className="bg-purple-600 hover:bg-purple-800 text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-110">Encode Now</Link>
      </div>

      <div className="mt-16 w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div className="bg-black bg-opacity-60 p-8 rounded-lg transform hover:-translate-y-2 transition-transform">
          <h2 className="text-3xl font-bold mb-4">Easy to Use</h2>
          <p className="text-lg">A simple and intuitive interface makes encoding and decoding messages a breeze.</p>
        </div>
        <div className="bg-black bg-opacity-60 p-8 rounded-lg transform hover:-translate-y-2 transition-transform">
          <h2 className="text-3xl font-bold mb-4">Secure</h2>
          <p className="text-lg">Your messages are securely hidden within the image data, making them difficult to detect.</p>
        </div>
        <div className="bg-black bg-opacity-60 p-8 rounded-lg transform hover:-translate-y-2 transition-transform">
          <h2 className="text-3xl font-bold mb-4">Free & Open Source</h2>
          <p className="text-lg">This tool is free to use and the source code is available for you to view and contribute.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
