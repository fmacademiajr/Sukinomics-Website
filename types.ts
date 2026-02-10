import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
}

export interface Tier {
  name: string;
  translation: string;
  benefits: string[];
  color: string;
  icon: React.ComponentType<any>;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  image: string;
}

export interface RewardItem {
  id: string;
  name: string;
  points: number;
  category: string;
  image: string;
}

export interface StoryItem {
  id: string;
  title: string;
  author: string;
  role: string;
  content: string;
  image: string;
}