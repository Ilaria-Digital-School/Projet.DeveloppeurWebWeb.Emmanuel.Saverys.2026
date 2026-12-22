import React from 'react';
import { X } from 'lucide-react';

//last -v 

const CreateMethodes = ({ type, content, onClose }) => {
  return (
    <div className="methode-container">
      <div className="methode-card">
        <div className="methode-header">
          <h2>{type}</h2>
          {onClose && <X size={24} className="close-icon" onClick={onClose} />}
        </div>
        <div className="methode-content">
          <p>{content}</p>
        </div>
      </div>
    </div>
  );
};

export default CreateMethodes;
