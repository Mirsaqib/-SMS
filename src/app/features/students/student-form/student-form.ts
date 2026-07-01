
import {
  Component,
  EventEmitter,
  Output,
  Input,
  inject,
  OnChanges,
  SimpleChanges
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  ReactiveFormsModule,
  FormBuilder,
  Validators
} from '@angular/forms';

import { StudentService } from '../../../core/services/student.service';
import { ToastService } from '../../../core/services/toast.service';

import { Student } from '../../../shared/models/student.model';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentFormComponent implements OnChanges {

  private fb = inject(FormBuilder);
  private studentService = inject(StudentService);
  private toastService = inject(ToastService);

  @Output() close = new EventEmitter<void>();
  @Output() saved = new EventEmitter<void>();

  @Input() editMode = false;
  @Input() student: Student | null = null;

  studentForm = this.fb.group({

    admissionNumber: ['', Validators.required],

    rollNumber: ['', Validators.required],

    firstName: ['', Validators.required],

    lastName: ['', Validators.required],

    gender: ['', Validators.required],

    dateOfBirth: ['', Validators.required],

    email: [
      '',
      [
        Validators.required,
        Validators.email
      ]
    ],

    phoneNumber: ['', Validators.required],

    address: ['', Validators.required],

    guardianName: ['', Validators.required],

    guardianPhone: ['', Validators.required]

  });

  ngOnChanges(changes: SimpleChanges): void {

    if (changes['student']) {

      if (this.student) {

        this.studentForm.patchValue({

          admissionNumber: this.student.admissionNumber,
          rollNumber: this.student.rollNumber,
          firstName: this.student.firstName,
          lastName: this.student.lastName,
          gender: this.student.gender,
          dateOfBirth: this.student.dateOfBirth,
          email: this.student.email,
          phoneNumber: this.student.phoneNumber,
          address: this.student.address,
          guardianName: this.student.guardianName,
          guardianPhone: this.student.guardianPhone

        });

      } else {

        this.studentForm.reset();

      }

    }

  }

  cancel(): void {

    this.studentForm.reset();

    this.close.emit();

  }

  submit(): void {

    if (this.studentForm.invalid) {

      this.studentForm.markAllAsTouched();

      return;

    }

    const studentData = this.studentForm.getRawValue() as any;

    if (this.editMode && this.student) {

      this.studentService
        .updateStudent(this.student.id, studentData)
        .subscribe({

          next: (response) => {

            this.toastService.show(
              response.message ?? 'Student updated successfully',
              'success'
            );

            this.saved.emit();

            this.studentForm.reset();

            this.close.emit();

          },

          error: (err) => {

            console.error(err);

            this.toastService.show(
              'Failed to update student',
              'error'
            );

          }

        });

    } else {

      this.studentService
        .createStudent(studentData)
        .subscribe({

          next: (response) => {

            this.toastService.show(
              response.message ?? 'Student added successfully',
              'success'
            );

            this.saved.emit();

            this.studentForm.reset();

            this.close.emit();

          },

          error: (err) => {

            console.error(err);

            this.toastService.show(
              'Failed to create student',
              'error'
            );

          }

        });

    }

  }

}
