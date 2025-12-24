import React from 'react';
import {Link} from 'react-router';
import hero from '../assets/hero.webp';

export default function CustomImageText({
  imageSrc = hero,
  alt = 'Hero',
  title = '',
  description = '',
  buttonText = 'Shop Now',
  buttonHref = '#',
}) {
  return (
    <div className="w-full">
      <div className="flex flex-col md:flex-row items-stretch">
        {/* Left: full-width image */}
        <div className="md:w-1/2 w-full">
          <img
            src={imageSrc}
            alt={alt}
            className="w-full h-full object-cover block"
          />
        </div>

        {/* Right: centered heading, description, and button */}
        <div className="md:w-1/2 w-full flex items-center justify-center p-8 bg-white">
          <div className="text-center max-w-xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">{title}</h2>
            <p
              style={{marginBottom: 'calc(var(--spacing) * 6)'}}
              className="text-base md:text-lg text-gray-700"
            >
              {description}
            </p>
            <Link
              to={buttonHref}
              className="inline-block bg-black px-6 py-3 rounded-md hover:opacity-90"
              style={{color: 'white'}}
            >
              {buttonText}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
