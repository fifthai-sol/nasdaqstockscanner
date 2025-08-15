
import React from 'react';

export const ScanIcon: React.FC = () => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    className="h-5 w-5" 
    viewBox="0 0 24 24" 
    strokeWidth="2" 
    stroke="currentColor" 
    fill="none" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
    <path d="M4 8v-2a2 2 0 0 1 2 -2h2"></path>
    <path d="M4 16v2a2 2 0 0 0 2 2h2"></path>
    <path d="M16 4h2a2 2 0 0 1 2 2v2"></path>
    <path d="M16 20h2a2 2 0 0 0 2 -2v-2"></path>
    <path d="M5 12l14 0"></path>
  </svg>
);

export const ArrowUpIcon: React.FC = () => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    className="h-4 w-4" 
    viewBox="0 0 24 24" 
    strokeWidth="3" 
    stroke="currentColor" 
    fill="none" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
    <path d="M17 7l-10 10"></path>
    <path d="M8 7l9 0l0 9"></path>
  </svg>
);

export const NasdaqIcon: React.FC = () => (
    <div className="w-12 h-12 flex items-center justify-center bg-gray-800 rounded-lg">
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        className="h-8 w-8 text-brand-blue" 
        viewBox="0 0 24 24" 
        strokeWidth="2" 
        stroke="currentColor" 
        fill="none" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      >
        <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
        <path d="M3 12h2.5l1.5 -6l2 12l2 -9l1.5 3h2.5"></path>
        <path d="M15 11l1 -2l1.5 4l1.5 -4l1 2"></path>
      </svg>
    </div>
);
