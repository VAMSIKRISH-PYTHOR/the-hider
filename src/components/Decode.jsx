import React, { useState, useRef } from 'react';
import { decodeMessage } from '../steganography';

const Decode = () => {
  const [image, setImage] = useState(null);
  const [decodedMessage, setDecodedMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const canvasRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = canvasRef.current;
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  const handleDecode = () => {
    setLoading(true);
    setTimeout(() => {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const message = decodeMessage(imageData);
      setDecodedMessage(message);
      setLoading(false);
    }, 1000); // Simulate loading
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-white">
      <div className="bg-black bg-opacity-50 p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6 text-center">Decode Message</h1>
        <canvas ref={canvasRef} className="hidden"></canvas>
        <div className="mb-4">
          <label htmlFor="image-upload" className="block text-sm font-bold mb-2">Choose an image to decode:</label>
          <input id="image-upload" type="file" accept="image/*" onChange={handleImageChange} className="w-full bg-gray-700 text-white p-2 rounded" />
        </div>
        <button onClick={handleDecode} className="w-full bg-purple-600 hover:bg-purple-800 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline" disabled={loading}>
          {loading ? 'Decoding...' : 'Decode'}
        </button>
        {decodedMessage && (
          <div className="mt-6">
            <h2 className="text-xl font-bold mb-2 text-center">Decoded Message:</h2>
            <p className="text-white text-center bg-gray-700 p-4 rounded-lg">{decodedMessage}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Decode;
