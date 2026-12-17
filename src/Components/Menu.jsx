import React from 'react';
import image1 from '../Assets/food8.jpg';
import image2 from '../Assets/food3.jpg';
import image3 from '../Assets/food2.jpg';
import image4 from '../Assets/food10.jpg';

const Menu = () => {
  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-white to-[#b9c6ba] text-[#176d1a] pt-32 pb-24 px-6 text-center">

      {/* HERO */}
      <h1 className="text-6xl font-bold mb-10">What We Offer</h1>
      <p className="max-w-3xl mx-auto text-lg mb-16">
        At Lettuce Cook, we don’t believe in fixed menus. Every event is customized to fit your needs.
        Below are some of our most popular offerings
      </p>

      {/* BREAKFAST */}
      <div className="mb-20">
        <h2 className="text-4xl font-bold mb-8">Breakfast Options</h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto text-lg text-left">
          <ul className="space-y-2">
            <li className="hover:text-[#144c13] transition">Yogurt Parfait, Bagel & Fresh Fruit</li>
            <li className="hover:text-[#144c13] transition">Oatmeal, Hard Boiled Egg, Pastry & Fruit</li>
            <li className="hover:text-[#144c13] transition">Breakfast Sandwich (Sausage, Bacon, or Ham)</li>
          </ul>
          <ul className="space-y-2">
            <li className="hover:text-[#144c13] transition">Breakfast Burritos (with Salsa & Sour Cream)</li>
            <li className="hover:text-[#144c13] transition">Scrambled Eggs, Bacon or Sausage</li>
            <li className="hover:text-[#144c13] transition">Seasonal Egg Casserole</li>
          </ul>
        </div>
      </div>

      {/* LUNCH */}
      <div className="mb-20">
        <h2 className="text-4xl font-bold mb-8">Lunch Favorites</h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto text-lg text-left">
          <ul className="space-y-2">
            <li className="hover:text-[#144c13] transition">Chicken Alfredo & Broccoli</li>
            <li className="hover:text-[#144c13] transition">Mexican Lasagna & Chips + Salsa</li>
            <li className="hover:text-[#144c13] transition">Beef Stroganoff</li>
            <li className="hover:text-[#144c13] transition">Stuffed Peppers</li>
          </ul>
          <ul className="space-y-2">
            <li className="hover:text-[#144c13] transition">Sesame Chicken & Rice</li>
            <li className="hover:text-[#144c13] transition">Meatloaf & Mashed Potatoes</li>
            <li className="hover:text-[#144c13] transition">Taco Bar</li>
            <li className="hover:text-[#144c13] transition">Soup, Sandwich & Salad Combos</li>
          </ul>
        </div>
      </div>

      {/* SANDWICHES */}
      <div className="mb-20">
        <h2 className="text-4xl font-bold mb-8">Sandwich Selections</h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto text-lg text-left">
          <ul className="space-y-2">
            <li className="hover:text-[#144c13] transition">California Oven Roasted Turkey</li>
            <li className="hover:text-[#144c13] transition">Chicken Caesar</li>
            <li className="hover:text-[#144c13] transition">Veggie (Hummus, Feta, Roasted Veggies)</li>
          </ul>
          <ul className="space-y-2">
            <li className="hover:text-[#144c13] transition">Italian</li>
            <li className="hover:text-[#144c13] transition">Roast Beef</li>
            <li className="hover:text-[#144c13] transition">Chicken Salad</li>
          </ul>
        </div>
      </div>

      {/* GALLERY */}
      <div className="mb-20">
        <h2 className="text-4xl font-bold mb-8">A Look at Our Creations</h2>
        <div className="grid md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {[image1, image2, image3, image4].map((img, index) => (
            <img key={index} src={img} alt="Food" className="rounded-lg shadow-md" />
          ))}
        </div>
      </div>

      {/* CUSTOM MESSAGE */}
      <div className="max-w-4xl mx-auto mb-16">
        <h2 className="text-4xl font-bold mb-4">Have Something Specific in Mind?</h2>
        <p className="text-lg">
          We specialize in fully customized catering. Whether you’re planning an intimate gathering, 
          a corporate event, or a large celebration - we’ve got you covered.
        </p>
      </div>

      {/* CTA */}
      <a
        href="/contact"
        className="bg-[#176d1a] text-white px-8 py-4 rounded-lg text-lg hover:bg-[#144c13] transition shadow-lg"
      >Request a Custom Menu</a>
    </div>
  );
};

export default Menu;