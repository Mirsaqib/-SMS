import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

import { StudentService } from '../../../core/services/student.service';
import { Student } from '../../../shared/models/student.model';

@Component({
  selector: 'app-student-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-details.html',
  styleUrl: './student-details.css'
})
export class StudentDetailsComponent implements OnInit {

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private studentService = inject(StudentService);

  student?: Student;

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {

      this.loadStudent(id);

    }

  }

  loadStudent(id: string): void {

    this.studentService.getStudentById(id).subscribe({

      next: (response) => {

        this.student = response.data;

      },

      error: (err) => {

        console.error(err);

      }

    });

  }

  goBack(): void {

    this.router.navigate(['/students']);

  }

}