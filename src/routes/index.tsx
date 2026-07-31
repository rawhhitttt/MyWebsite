import React from 'react';
import { Hero } from '../components/site/Hero';
import { Internships } from '../components/site/Internships';
import { Competitions } from '../components/site/Competitions';
import { Leadership } from '../components/site/Leadership';
import { Certifications } from '../components/site/Certifications';
import { Gallery } from '../components/site/Gallery';
import { ContactFooter } from '../components/site/ContactFooter';

// SEO Title & Meta Description as specified in guide
export const pageSeo = {
  title: 'Rohit Singh — Strategy, Product & Operations Specialist',
  description: 'Portfolio of Rohit Singh. Ex-McKinsey/BCG Strategy Intern, National Case Champion, and Top Institute Leader.',
};

export default function IndexPage() {
  return (
    <div className="relative">
      <Hero />
      <Internships />
      <Competitions />
      <Leadership />
      <Certifications />
      <Gallery />
      <ContactFooter />
    </div>
  );
}
