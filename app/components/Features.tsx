import React from 'react';

const features = [
  {
    title: 'Visual Dokuments',
    description: 'Create impactful docs, presentations, and websites that engage.',
  },
  {
    title: 'Photo and Video Editor',
    description: 'Edit, crop, and enhance your photos and videos with ease.',
  },
  {
    title: 'Print',
    description: 'Design and order business cards, flyers, and more to be delivered to your door.',
  },
];

const Features = () => {
  return (
    <section className="bg-gray-100 py-20 fadeIn">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Everything you need to create
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-md text-center">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
