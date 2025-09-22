import { FaHeartbeat, FaBatteryFull, FaBell, FaMobileAlt,FaRobot, FaHandPointer} from 'react-icons/fa';
import wearImg from '../assets/image/img1.jpg';
import syncImg from '../assets/image/img2.jpg';
import aiImg from '../assets/image/img3.jpg';

import {
 
  FaMoon,
  FaSpa,
  FaFire,

  
} from "react-icons/fa";

export const leftFeatures = [
  {
    icon: <FaHeartbeat />,
    title: "Heart Rate",
    desc: "Track your real-time heart health continuously.",
  },
  {
    icon: <FaMoon />,
    title: "Sleep Tracking",
    desc: "Analyze REM, light, and deep sleep stages.",
  },
  {
    icon: <FaFire />,
    title: "Calorie Burn",
    desc: "Monitor calories burned throughout the day.",
  },
];

export const rightFeatures = [
  {
    icon: <FaRobot />,
    title: "AI Insights",
    desc: "Get personalized recommendations and health scores.",
  },
  {
    icon: <FaSpa />,
    title: "Meditation",
    desc: "Guided mindfulness with stress-level tracking.",
  },
  {
    icon: <FaBell />,
    title: "Smart Alerts",
    desc: "Gentle nudges for sleep, rest, and productivity.",
  },
];
export const faqs = [
 {
    question: "Why are smart rings considered the future of wellness?",
    answer:
      "Because they offer powerful health-tracking in the most discreet and wearable form yet. Smart rings support screen-free, passive monitoring of sleep, stress, heart rate, and more—making them ideal for the growing demand for digital wellness that blends into daily life, rather than distracts from it.",
  },
  {
    question: "What features make smart rings unique?",
    answer:
      "Unlike other wearables, smart rings combine minimalist design, long battery life, and high-precision biometric sensors. They track everything from HRV to skin temperature, offering AI-powered insights without buzzing or lighting up your wrist every five minutes. Plus, they’re incredibly comfortable and stylish—you’ll forget you’re even wearing tech.",
  },
  {
    question: "Can smart rings replace other wearables?",
    answer:
      "In many cases, yes—especially for users focused on sleep quality, recovery, and mental wellness. While smartwatches may still dominate in workout tracking or GPS functionality, smart rings excel in 24/7 biometric monitoring, stress tracking, and personalized wellness coaching.",
  },
  {
    question: "Are smart rings worth it?",
    answer:
      "Absolutely—if you're someone who values wellness without the noise. Their accurate data, lightweight design, and actionable insights make smart rings a solid investment in your health, especially as technology continues to evolve toward more seamless, human-centered tools.",
  },
];


export const features = [
  { icon: <FaHeartbeat />, title: 'Heart Rate Monitor', desc: 'Track your real-time heart health.' },
  { icon: <FaBatteryFull />, title: 'Long Battery', desc: 'Lasts 5–7 days on a single charge.' },
  { icon: <FaBell />, title: 'Smart Alerts', desc: 'Get notifications directly on your finger.' },
  { icon: <FaMobileAlt />, title: 'App Sync', desc: 'Connect with Android/iOS easily.' },
];
export const steps = [
  {
    img: wearImg,
    icon: <FaHandPointer className=" text-3xl mb-2" />,
    title: "Wear the Ring",
    desc: "Put it on like any regular ring — lightweight, stylish, and barely noticeable.",
  },
  {
    img: syncImg,
    icon: <FaMobileAlt className="text-3xl mb-2" />,
    title: "Sync with App",
    desc: "Connect to the mobile app for real-time insights on health and wellness.",
  },
  {
    img: aiImg,
    icon: <FaRobot className=" text-3xl mb-2" />,
    title: "Get Smart Insights",
    desc: "AI interprets your biometrics and provides personalized suggestions for better health.",
  },
];

export const comparisons = [
  {
    feature: "Form Factor",
    ring: "Lightweight, discreet, screen-free",
    watch: "Bulky, screen-dependent",
  },
  {
    feature: "Battery Life",
    ring: "5–7 days",
    watch: "1–3 days",
  },
  {
    feature: "Sleep Accuracy",
    ring: "Highly accurate (finger pulse point)",
    watch: "Less accurate (wrist placement)",
  },
  {
    feature: "Stress Monitoring",
    ring: "Passive & continuous",
    watch: "Often manual or limited",
  },
  {
    feature: "Notifications",
    ring: "Minimal (screen-free)",
    watch: "Full notifications, sometimes distracting",
  },
  {
    feature: "Style",
    ring: "Fashionable, elegant, invisible tech",
    watch: "Tech-focused, sporty",
  },
];
export const testimonials = [
  {
    quote: "This smart ring is a game-changer! I track my sleep, workouts, and heart rate without even noticing I'm wearing it.",
    name: "Anisha Shrestha",
    role: "Fitness Coach",
  },
  {
    quote: "Sleek design and powerful features. I love how lightweight and stylish it is – fits perfectly into my daily life.",
    name: "Rohit Sharma",
    role: "Tech Enthusiast",
  },
  {
    quote: "Battery lasts nearly a week and the companion app is intuitive. Truly a premium wearable experience!",
    name: "Sneha Karki",
    role: "Product Manager",
  },
];