'use client';

import Contact from '@/components/Contact';
import Projects from '@/components/Projects';
import About from '@/components/About';
'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Works from '@/components/Works';
import Skills from '@/components/Skills';
import Journey from '@/components/Journey';
import Footer from '@/components/Footer';
import portfolioData from '@/data/portfolio.json';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const projectImages = [
    '/assets/images/img_rectangle_369.png',
    '/assets/images/img_rectangle_369_396x836.png',
    '/assets/images/img_rectangle_369_1.png', // Fallback if more than 2 projects
  ];

  return (
    <>
      <Navbar
        name={portfolioData.name}
        isMenuOpen={isMenuOpen}
        toggleMenu={toggleMenu}
      />
      <main className="main-container">
        <div className="content-wrapper">
          <Hero
            name={portfolioData.name}
            role={portfolioData.role}
            tagline={portfolioData.tagline}
          />
          <Works projects={portfolioData.projects} projectImages={projectImages} />
          <Skills skills={portfolioData.skills} />
          <Journey highlights={portfolioData.highlights} />
          <Footer contactEmail={portfolioData.contact.email} />
        </div>
      </main>
    </>
  );
}