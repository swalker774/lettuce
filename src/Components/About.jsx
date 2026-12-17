import React from 'react';
import joanImage from '../Assets/joan.jpg'; 

const About = () => {
  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-white to-[#b9c6ba] flex flex-col items-center text-[#176d1a] text-center py-36 px-6">
      <h1 className="text-5xl font-bold mb-8">About Us</h1>
      <p className="text-lg max-w-4xl mb-4">
      Lettuce Cook, LLC, is a full-service catering company specializing in
      customized, homemade meals designed to suit any event or occasion.
      From intimate gatherings to large celebrations, we focus on crafting
      delicious, high-quality dishes tailored to meet our clients' unique
      tastes and preferences.
      </p>
      <p className="text-lg max-w-4xl mb-8">
      With an emphasis on fresh, locally-sourced
      ingredients, our team ensures every meal is prepared with care and
      attention to detail. Whether you're planning a wedding, corporate
      event, or family reunion, Lettuce Cook, LLC provides a personalized
      catering experience that transforms any event into a memorable
      culinary celebration. </p>


      <h2 className="text-4xl font-bold my-6">Meet Joan</h2>
      <div className="flex flex-col lg:flex-row items-center lg:items-start max-w-4xl">
        <img src={joanImage} alt="Joan" className="w-72 h-88 rounded-full mb-6 lg:mb-0 lg:mr-6"/>
        <div className="text-lg">
          <p className="mt-12 mb-4">
          Lettuce Cook, LLC, is a catering company founded by Joan Schlegel,
          whose passion for cooking began at a young age and blossomed as she
          raised her two daughters, preparing home-cooked meals with love and
          creativity. Joan's lifelong dedication to food and flavor has shaped
          her approach to catering, where every dish is made with care, quality
          ingredients, and a personal touch.
          </p>
          <p className="mb-4">
          Today, Joan is proud to serve the greater Lansing area, offering custom 
          catering services that bring joy, warmth, and delicious meals to events 
          of all sizes. Whether it's a family gathering or a corporate event, 
          Lettuce Cook, LLC is committed to delivering a memorable dining experience.
          </p>    
        </div>
      </div>
    </div>
  );
};

export default About;
