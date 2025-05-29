import React from 'react';

const reviews = [
  {
    name: "Ahmed Rahman",
    title: "Chief Accountant",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
    text: "Sample text. Click to select the text box. Click again or double click to start editing the text.",
  },
  {
    name: "Celia Almeda",
    title: "Secretary",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
    text: "Sample text. Click to select the text box. Click again or double click to start editing the text.",
  },
  {
    name: "Bob Roberts",
    title: "Sales Manager",
    img: "https://randomuser.me/api/portraits/men/76.jpg",
    text: "Sample text. Click to select the text box. Click again or double click to start editing the text.",
  },
];

const Review = () => {
  return (
    <div className="w-full px-4 py-16 text-center bg-gradient-to-t from-blue-100 ">
      <h2 className="mb-12 text-4xl font-bold text-pink-600">What do our users say?</h2>
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-stretch justify-center gap-6 md:flex-row">
          {reviews.map((user, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center w-full p-6 transition-transform duration-300 transform bg-white shadow-lg rounded-xl md:w-1/3 hover:scale-105 hover:shadow-2xl"
            >
              <p className="mb-4 text-gray-600">{user.text}</p>
              <div className="mb-2 avatar">
                <div className="w-24 rounded-full ring ring-pink-300 ring-offset-base-100 ring-offset-2">
                  <img src={user.img} alt={user.name} />
                </div>
              </div>
              <h3 className="font-bold">{user.name}</h3>
              <p className="text-sm text-gray-500">{user.title}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Review;
