// _components/FeatureItem.js
import React from 'react';

const FeatureItem = ({ icon, title, description }) => (
  <div className="flex flex-col items-center text-center p-4">
    <div className="mb-4">{icon}</div>
    <h4 className="text-xl font-semibold mb-2 text-white">{title}</h4> // White text
    <p className="text-purple-100">{description}</p>  // Lighter purple text
  </div>
);

export default FeatureItem;