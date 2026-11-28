'use client';

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { useInView } from 'react-intersection-observer';
import { useActiveSectionContext } from '../../context/active-section-context';
import { useSectionInView } from '../../lib/hooks';

function About() {

  const { ref } = useSectionInView("About");

  return (
    <motion.section ref={ref} id='about' className="mb-28 max-w-[45rem] text-center leading-8 sm:mb-40 scroll-mt-28" initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.175 }}>

      <SectionHeading>About me</SectionHeading>

      <p className="mb-5">I graduated with a bachelor's in <span className="font-medium">Software Engineering</span> in 2022. Today I'm the frontend team lead at Logatta, working mainly with <span className="font-medium">React</span>, <span className="font-medium">Next.js</span>, and <span className="font-medium">TypeScript</span>, and building backend features in <span className="font-medium">Python</span> and <span className="font-medium">Django</span>. Outside work, I build personal projects and games, from a real-time chat app to a 2D game with my own artwork.</p>

      <div className="mb-5">
        <strong>MY experience:</strong>
        <p><strong>- Frontend Team Lead, Logatta (Apr 2025 – Present):</strong> Promoted from junior developer to lead the frontend team within a year. I own the frontend and agent tools of Logi, the company's AI assistant, mentor a junior developer, and build backend features in Django.</p>
        <p><strong>- Frontend Developer, Logatta (Jul 2024 – Apr 2025):</strong> Built responsive features in Next.js, React, and TypeScript and maintained existing products, working with backend developers, designers, and product managers.</p>
        <p><strong>- Advanced Web Development with JavaScript, Code Fellows bootcamp (2023):</strong> Six-month program covering Node.js, Express, React, PostgreSQL, and data structures.</p>
      </div>

      <div className="mb-5">
        <strong>Currently: </strong>
        <p><span className="font-medium">Leading the frontend team at Logatta and growing toward full-stack development with Django.</span></p>
      </div>
    </motion.section>
  );
}

export default About