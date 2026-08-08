import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {

  id: number;

  title: string;

  image: string;

  description: string;

  technologies: string[];

  live: string;

  github: string;

}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrls: ['./projects.css']
})

export class Projects {

  activeProject = signal<number>(1);

  selectedImage = signal<string | null>(null);

  projects: Project[] = [

    {

      id: 1,

      title: 'ATM Management System',

      image: 'images/atm.png',

      description:
        'Developed a desktop application that simulates ATM operations. Users can securely log in using their account number and PIN.',

      technologies: [
        'JAVA',
        'JDBC',
        'MySQL',
      ],

      live: '',

      github: ''

    },

    {

      id: 2,

      title: 'Employee Management System',

      image: 'images/ems.png',

      description:
        'Developed a web application to manage employee records efficiently. Implemented CRUD operations for employee data with a user-friendly interface. Improved record organization and streamlined HR management processes.  ',

      technologies: [
        'JAVA',
        'Spring Boot',
        'MySQL'
      ],

      live: '',

      github: ''

    },

    {

      id: 3,

      title: 'Ice Cream Website',

      image: 'images/ice.png',

      description:
        'Developed a Java-based Ice Cream Shop application that allows users to browse products and place orders.',

      technologies: [
        'JAVA',
        'JavaScript',
        'MySQL'
      ],

      live: '',

      github: ''

    },

    {

      id: 4,

      title: 'Library Management System',

      image: 'images/library.png',

      description:
        'Developed a desktop application to manage library books and member records efficiently.',

      technologies: [
        'JAVA',
        'JDBC',
        'MySQL'
      ],

      live: '',

      github: ''

    },

    {

      id: 5,

      title: 'E-Commerce Website',

      image: 'images/ecommerce.png',

      description:
        'Developed a Java-based E-Commerce application for browsing products and placing orders. It provides secure user authentication.',

      technologies: [
        'Springboot',
        'MySQL',
        'JavaScript'
      ],

      live: '',

      github: ''

    }

  ];

  toggleProject(id: number) {

    if (this.activeProject() === id) {

      return;

    }

    this.activeProject.set(id);

  }

  openImage(image: string) {
    console.log("Image clicked:", image);
    this.selectedImage.set(image);

    document.body.style.overflow = 'hidden';

  }

  closeImage() {

    this.selectedImage.set(null);

    document.body.style.overflow = '';

  }

  @HostListener('document:keydown.escape')

  onEscape() {

    this.closeImage();

  }

}