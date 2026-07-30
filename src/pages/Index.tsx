// Replace placeholder with scroll world preview
import React, { useEffect } from 'react';
import * as scrollWorld from '../lib/scrub-engine.js';

const Index = () => {
  useEffect(() => {
    // Container for scroll engine
    const container = document.getElementById('scroll-container');

    // Configuration with still images
    const config = {
      sections: [
        {
          id: 'hero',
          label: 'Hero Exterior',
          still: '/assets/hero-exterior.png',  // Path from src/assets/
          accent: 'terracotta'
        },
        {
          id: 'counter',
          label: 'Coffee Counter',
          still: '/assets/counter.png',
          accent: 'cream'
        },
        {
          id: 'lounge',
          label: 'Sofa Lounge',
          still: '/assets/lounge.png',
          accent: 'terracotta'
        }
      ],
      // No clips since this is a still-only preview
      connectors: [],
      diveScroll: 1.3,
      connScroll: 0.9
    };

    scrollWorld.mountScrollWorld(container, config);
  }, []);

  return <div id='scroll-container' className='min-h-screen'/>;
};
export default Index;