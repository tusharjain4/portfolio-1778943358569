'use client';

import React from 'react';

interface JourneyProps {
  highlights: string[];
}

const Journey: React.FC<JourneyProps> = ({ highlights }) => {
  return (
    <section className="journey-section">
      <div className="journey-content">
        <h2 className="journey-title">My Journey</h2>
        
        <div className="journey-list" role="list">
          {highlights.map((highlight, index) => (
            <article className="journey-item" role="listitem" key={index}>
              <div className="journey-header">
                <div className="journey-icon">
                  <img src="/assets/images/img_icon_building_2.svg" alt="Achievement icon" />
                </div>
                <div className="journey-info">
                  <h3 className="journey-institution">Key Achievement</h3>
                  <p className="journey-period">Ongoing</p>
                </div>
              </div>
              <div className="journey-details">
                <img src="/assets/images/img_line_container.svg" alt="" className="journey-line" />
                <p className="journey-description">
                  {highlight}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journey;