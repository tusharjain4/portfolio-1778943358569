'use client';

import React from 'react';

interface HeroProps {
  name: string;
  role: string;
  tagline: string;
}

const Hero: React.FC<HeroProps> = ({ name, role, tagline }) => {
  const [firstRoleWord, ...restRoleWords] = role.split(' ');
  const secondRoleWord = restRoleWords.join(' ');

  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="hero-left">
          <div className="hero-text-container">
            <h2 className="hero-hello">Hello</h2>
            <p className="hero-im">I&apos;m</p>
          </div>
          <p className="scroll-text">Scroll to explore</p>
          <img src="/assets/images/img_rectangle_1.png" alt="Developer portfolio showcase" className="hero-image" />
        </div>
        
        <div className="hero-right">
          <div className="title-stack">
            <div className="title-role-row">
              <span className="role-pill role-pill-top">{firstRoleWord}</span>
              <span className="role-pill role-pill-bottom">{secondRoleWord}</span>
            </div>
            <p className="title-nikita">{name}</p>
          </div>
          
          <p className="hero-description">
            {tagline}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;