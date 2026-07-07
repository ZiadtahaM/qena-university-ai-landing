/**
 * @fileoverview Main Application Component for Qena University AI Landing Page.
 * This component handles the core layout, rendering AI research features, 
 * and user interactions (like smoothly scrolling to sections).
 */

import { Component, HostListener } from '@angular/core';

/**
 * Interface representing an AI Feature to be displayed on the landing page.
 */
interface AIFeature {
  /** The title of the AI field (e.g., "Machine Learning") */
  name: string;
  /** A brief description of the research or technology */
  description: string;
  /** An emoji or icon string representing the feature */
  icon: string;
  /** The CSS class used to apply a specific gradient color */
  colorClass: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  /** The main title of the application */
  title = 'Qena University AI';

  /** Boolean flag to determine if the page has been scrolled (used for styling the navbar) */
  isScrolled = false;

  /**
   * List of AI capabilities and research areas.
   * This array is iterated over in the HTML template to dynamically render feature cards.
   */
  aiFeatures: AIFeature[] = [
    {
      name: 'Machine Learning',
      description: 'Developing novel algorithms for predictive modeling, deep learning architectures, and scalable data analysis frameworks.',
      icon: '🧠',
      colorClass: 'gradient-blue'
    },
    {
      name: 'Natural Language Processing',
      description: 'Building advanced LLMs, semantic understanding systems, and multilingual real-time translation engines.',
      icon: '💬',
      colorClass: 'gradient-purple'
    },
    {
      name: 'Computer Vision',
      description: 'Innovating in real-time object detection, facial recognition, and autonomous spatial awareness systems.',
      icon: '👁️',
      colorClass: 'gradient-cyan'
    },
    {
      name: 'Robotics & Autonomy',
      description: 'Designing intelligent robotic systems capable of complex decision-making in dynamic, unpredictable environments.',
      icon: '🤖',
      colorClass: 'gradient-pink'
    }
  ];

  /**
   * Listens to the window scroll event to apply a glassmorphism effect 
   * to the navigation bar when the user scrolls down.
   */
  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    this.isScrolled = window.scrollY > 50;
  }

  /**
   * Smoothly scrolls the viewport to the designated section ID.
   * @param elementId The HTML ID of the element to scroll to (e.g., 'features').
   */
  scrollToElement(elementId: string): void {
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
