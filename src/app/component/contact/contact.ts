import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import emailjs from '@emailjs/browser';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {

  contactForm: FormGroup;
  isSubmitting = false;

  constructor(private fb: FormBuilder) {

    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });

  }

  async onSubmit() {

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();

      Swal.fire({
        icon: 'error',
        title: 'Invalid Form',
        text: 'Please fill all fields correctly!'
      });

      return;
    }

    this.isSubmitting = true;

    try {

      await emailjs.send(
        'service_anjar9529',
        'template_qrbn85j',
        {
          name: this.contactForm.value.name,
          email: this.contactForm.value.email,
          subject: this.contactForm.value.subject,
          message: this.contactForm.value.message,
        },
        'a_ir6_7TG_ae446Ls'
      );

      Swal.fire({
        icon: 'success',
        title: 'Message Sent!',
        text: 'I will get back to you soon 🚀',
        timer: 2500,
        showConfirmButton: false
      });

      this.contactForm.reset();

    } catch (error) {

      Swal.fire({
        icon: 'error',
        title: 'Failed!',
        text: 'Something went wrong. Try again later.'
      });

    }

    this.isSubmitting = false;
  }
}
