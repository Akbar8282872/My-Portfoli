/**
 * Main Application Entry Point
 */

import { initNavigation } from './navigation.js';
import { initMotion } from './motion.js';
import { initProjects } from './projects.js';
import { initBenchmarks } from './benchmarks.js';
import { initContactForm } from './contact.js';

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initProjects();
  initBenchmarks();
  initMotion();
  initContactForm();
});
