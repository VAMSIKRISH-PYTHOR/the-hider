const encodeMessage = (imageData, message) => {
  const data = new Uint8ClampedArray(imageData.data);
  const messageLength = message.length;
  const lengthBinary = messageLength.toString(2).padStart(32, '0');
  const messageBinary = message.split('').map(char => char.charCodeAt(0).toString(2).padStart(8, '0')).join('');
  const binaryData = lengthBinary + messageBinary;

  for (let i = 0; i < binaryData.length; i++) {
    const bit = parseInt(binaryData[i], 2);
    data[i] = (data[i] & 0xFE) | bit;
  }

  return new ImageData(data, imageData.width, imageData.height);
};

const decodeMessage = (imageData) => {
  const data = imageData.data;
  let lengthBinary = '';
  for (let i = 0; i < 32; i++) {
    lengthBinary += data[i] & 1;
  }
  const messageLength = parseInt(lengthBinary, 2);
  const messageBinaryLength = messageLength * 8;
  let messageBinary = '';
  for (let i = 32; i < 32 + messageBinaryLength; i++) {
    messageBinary += data[i] & 1;
  }

  const message = messageBinary.match(/.{1,8}/g);
  if (!message) {
    return '';
  }
  return message.map(byte => String.fromCharCode(parseInt(byte, 2))).join('');
};

export { encodeMessage, decodeMessage };
