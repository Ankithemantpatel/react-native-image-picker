
import { useState } from 'react';

export const useImagePicker = () => {
  const [image, setImage] = useState(null);

  const handleImage = (img) => {
    setImage(img);
  };

  return { image, handleImage };
};
