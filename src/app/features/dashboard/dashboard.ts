import { Component, OnInit, inject } from '@angular/core';

import { StudentService } from '../../core/services/student.service';
import { Student } from '../../shared/models/student.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {

  private studentService = inject(StudentService);

  email = localStorage.getItem('email');
  role = localStorage.getItem('role');

  studentCount = 0;

  students: Student[] = [];

  ngOnInit(): void {

    this.loadStudentCount();

  }

  loadStudentCount(): void {

    this.studentService.getStudents().subscribe({

      next: (response) => {

        this.students = response.data;

        this.studentCount = this.students.length;

      },

      error: (error) => {

        console.error('Error loading students', error);

      }

    });

  }

}