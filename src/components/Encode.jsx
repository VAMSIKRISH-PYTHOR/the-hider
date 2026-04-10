import React, { useState, useRef } from 'react';
import { encodeMessage } from '../steganography';

const Encode = () => {
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState('');
  const [encodedImageUrl, setEncodedImageUrl] = useState(null);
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

  const handleMessageChange = (e) => {
    setMessage(e.target.value);
  };

  const handleEncode = () => {
    setLoading(true);
    setTimeout(() => {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const newImageData = encodeMessage(imageData, message);
      ctx.putImageData(newImageData, 0, 0);
      const url = canvas.toDataURL('image/png');
      setEncodedImageUrl(url);
      setLoading(false);
    }, 1000); // Simulate loading
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-white">
      <div className="bg-black bg-opacity-50 p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6 text-center">Encode Message</h1>
        <canvas ref={canvasRef} className="hidden"></canvas>
        <div className="mb-4">
          <label htmlFor="image-upload" className="block text-sm font-bold mb-2">Choose an image:</label>
          <input id="image-upload" type="file" accept="image/*" onChange={handleImageChange} className="w-full bg-gray-700 text-white p-2 rounded" />
        </div>
        <div className="mb-6">
          <label htmlFor="message-input" className="block text-sm font-bold mb-2">Enter your secret message:</label>
          <textarea id="message-input" value={message} onChange={handleMessageChange} className="w-full h-32 px-3 py-2 text-base text-white placeholder-gray-400 bg-gray-700 border border-gray-600 rounded-lg focus:shadow-outline" />
        </div>
        <button onClick={handleEncode} className="w-full bg-purple-600 hover:bg-purple-800 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline" disabled={loading}>
          {loading ? 'Encoding...' : 'Encode'}
        </button>
        {encodedImageUrl && (
          <div className="mt-6">
            <h2 className="text-xl font-bold mb-2 text-center">Encoded Image:</h2>
            <img src={encodedImageUrl} alt="Encoded" className="mx-auto" />
            <a href={encodedImageUrl} download="encoded-image.png" className="block w-full bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded mt-4 text-center">Download Encoded Image</a>
          </div>
        )}
      </div>
    </div>
  );
};

export default Encode;
