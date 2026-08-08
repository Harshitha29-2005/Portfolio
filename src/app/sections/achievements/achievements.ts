import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Achievement {
  title: string;
  description: string;
  icon: string;
  year: string;
  color: string;
  certificate: string;
}

@Component({
  selector: 'app-achievements',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './achievements.html',
  styleUrl: './achievements.css'
})

export class Achievements {

  achievements: Achievement[] = [

    {
      title: 'Bootcamp & Hackathon',
      description: 'Successfully participated in a BOOTCAMP and HACKATHON focused on JAVA.',
      icon: 'bi bi-award-fill',
      year: 'Apr 2024',
      color: '#8b5cf6',
      certificate: 'certificates/bc hack cert.png'
    },

    {
      title: 'Bootcamp $ Smart Hackathon',
      description: 'Successfully participated in a BOOTCAMP and SMART HACKATHON focused on JAVA.',
      icon: 'bi bi-award-fill',
      year: 'Oct 2024',
      color: '#06b6d4',
      certificate: 'certificates/bc sm hack cert.png'
    },

    {
      title: 'The MERN Stack & FSD',
      description: 'I Completed MERN Stack & FSD Course on NPTEL.',
      icon: 'bi-code-slash',
      year: 'Oct 2024',
      color: '#10b981',
      certificate: 'certificates/Infosys FSD.png'
    },

    {
      title: 'Blackbucks Internship',
      description: 'I Completed an Internship at Blackbucks.',
      icon: 'bi bi-award-fill',
      year: 'May 2025 - Jul 2025',
      color: '#ef4444',
      certificate: 'certificates/blackbucks.png'
    },

    {
      title: 'Python',
      description: 'I Certified in Python.',
      icon: 'bi bi-filetype-py',
      year: 'Jul 2025',
      color: '#f97316',
      certificate: 'certificates/python.png'
    },

    {
      title: 'Full Stack Web Development',
      description: 'I Completed as a Full Stack Web Developer.',
      icon: 'bi-code-slash',
      year: 'Jun 2025',
      color: '#3b82f6',
      certificate: 'certificates/fsd.png'
    }

  ];

  selectedCertificate = '';

  openCertificate(img: string) {
    this.selectedCertificate = img;
  }

  closeCertificate() {
    this.selectedCertificate = '';
  }

}