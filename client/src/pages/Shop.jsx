import React, { useState } from 'react';
import img1 from '../assets/image/img7.jpg';
import img2 from '../assets/image/img2.jpg';
import img3 from '../assets/image/img3.jpg';
import img4 from '../assets/image/img4.jpg';
import img5 from '../assets/image/img10.jpg';

const images = [img1, img2, img3, img4, img5];
const sizes = ['6', '7', '8', '9', '10', '11', '12', '13'];
function Shop() {
    const [selectedImage, setSelectedImage] = useState(images[0]);
  const [selectedSize, setSelectedSize] = useState('7');
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="min-h-screen bg-white pt-28 px-6 lg:px-20">
      {/* pt-28 pushes content below navbar */}

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* LEFT: Image Section */}
        <div>
          <div className="mb-4 rounded-lg overflow-hidden shadow-lg">
            <img
              src={selectedImage}
              alt="Ring Preview"
              className="w-full h-[420px] object-cover"
            />
          </div>

          <div className="flex gap-4">
            {images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`Thumbnail ${idx}`}
                onClick={() => setSelectedImage(img)}
                className={`w-20 h-20 object-cover cursor-pointer rounded border-2 ${
                  selectedImage === img ? 'border-blue-600' : 'border-transparent'
                }`}
              />
            ))}
          </div>
        </div>

        {/* RIGHT: Product Info */}
        <div className="space-y-6">
          <h1 className="text-3xl font-bold text-gray-800">Titanium Smart Ring</h1>
          <p className="text-xl text-gray-600">Rs. 8,999</p>
          <p className="text-sm text-gray-500">SKU: TSMR-7</p>

          {/* Size Selector */}
          <div>
            <p className="text-gray-700 font-semibold mb-1">Select Size:</p>
            <div className="flex gap-3 flex-wrap">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-3 py-1 border rounded ${
                    selectedSize === size
                      ? 'border-blue-600 text-blue-600'
                      : 'border-gray-300'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity & Add to Cart */}
          <div className="flex items-center gap-4 mt-4">
            <label htmlFor="">Quantity</label>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-16 border border-gray-300 rounded px-2 py-1"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded transition">
              Pre-Order Now
            </button>
          </div>

          {/* Description */}
          <div className="pt-6 border-t mt-6 text-gray-600 text-sm space-y-1">
            <p><strong>Material:</strong> Titanium</p>
            <p><strong>Dimensions:</strong> 7 × 2.5 mm</p>
            <p><strong>Weight:</strong> 2.5 g</p>
            <p><strong>Battery Life:</strong> 5–7 days</p>
            <p><strong>Water Resistance:</strong> IP67</p>
            <p><strong>Certificates:</strong> CE / FCC / ROHS</p>
            <p><strong>Package Size:</strong> 194 × 108 × 56 mm</p>
            <p><strong>Package Weight:</strong> 147 g</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Shop