/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Destination {
  id: string;
  name: string;
  tagline: string;
  image: string;
  startingPrice: number;
  routes: string[];
  description: string;
  category: 'beaches' | 'hills' | 'temples' | 'cities' | 'backwaters';
}

export interface Package {
  id: string;
  title: string;
  description: string;
  image: string;
  days: number;
  nights: number;
  price: number;
  rating: number;
  reviewsCount: number;
  facilities: string[];
  category: string;
  destinations: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  image: string;
  rating: number;
  reviewText: string;
  location: string;
  date: string;
}

export interface RouteMapData {
  id: string;
  name: string;
  duration: string;
  difficulty: string;
  path: string; // SVG path command for the dotted line
  destinations: {
    name: string;
    x: number; // percentage width
    y: number; // percentage height
    image: string;
    description: string;
  }[];
}
