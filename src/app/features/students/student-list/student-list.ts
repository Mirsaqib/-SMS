
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { StudentService } from '../../../core/services/student.service';
import { ToastService } from '../../../core/services/toast.service';

import { Student } from '../../../shared/models/student.model';
import { CreateStudent } from '../../../shared/models/student-create.model';

import { StudentFormComponent } from '../student-form/student-form';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    StudentFormComponent
  ],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentListComponent implements OnInit {

  private studentService = inject(StudentService);
  private router = inject(Router);
  private toastService = inject(ToastService);

  students: Student[] = [];
  filteredStudents: Student[] = [];

  searchText = '';

  showForm = false;

  editingStudentId: string | null = null;

  selectedStudent: Student | null = null;

  student: CreateStudent = {
    admissionNumber: '',
    rollNumber: '',
    firstName: '',
    lastName: '',
    gender: '',
    dateOfBirth: '',
    email: '',
    phoneNumber: '',
    address: '',
    guardianName: '',
    guardianPhone: ''
  };

  ngOnInit(): void {

    this.loadStudents();

  }

  loadStudents(): void {

    this.studentService.getStudents().subscribe({

      next: (response) => {

        this.students = response.data;
        this.filteredStudents = [...this.students];

      },

      error: (err) => {

        console.error(err);

        this.toastService.show(
          'Failed to load students',
          'error'
        );

      }

    });

  }

  searchStudents(): void {

    const search = this.searchText.toLowerCase();

    this.filteredStudents = this.students.filter(student =>

      student.firstName?.toLowerCase().includes(search) ||

      student.lastName?.toLowerCase().includes(search) ||

      student.email?.toLowerCase().includes(search) ||

      student.admissionNumber?.toLowerCase().includes(search) ||

      student.rollNumber?.toLowerCase().includes(search)

    );

  }

  addStudent(): void {

    this.selectedStudent = null;

    this.editingStudentId = null;

    this.showForm = true;

  }

  editStudent(student: Student): void {

    this.selectedStudent = student;

    this.editingStudentId = student.id;

    this.showForm = true;

  }

  closeForm(): void {

    this.showForm = false;

    this.selectedStudent = null;

    this.editingStudentId = null;

  }

  onStudentSaved(): void {

    this.loadStudents();

    this.closeForm();

  }

  viewStudent(id: string): void {

    this.router.navigate(['/students', id]);

  }

  deleteStudent(id: string): void {

    const confirmed = confirm(
      'Are you sure you want to delete this student?'
    );

    if (!confirmed) return;

    this.studentService.deleteStudent(id).subscribe({

      next: (response) => {

        this.toastService.show(

          response.message || 'Student deleted successfully',

          'success'

        );

        this.loadStudents();

      },

      error: (err) => {

        console.error(err);

        this.toastService.show(
          'Unable to delete student',
          'error'
        );

      }

    });

  }

}

