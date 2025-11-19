import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../../shared/material.module';
import { EtudiantService } from '../../core/service/etudiant.service';
import { Etudiant } from '../../core/models/Etudiant';

@Component({
  selector: 'app-etudiants-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MaterialModule, RouterModule],
  templateUrl: './etudiants-form.component.html',
  styleUrls: ['./etudiants-form.component.css']
})
export class EtudiantsFormComponent implements OnInit {
  etudiantForm: FormGroup;
  isEditMode = false;
  etudiantId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private etudiantService: EtudiantService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.etudiantForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id && id !== 'new') {
      this.isEditMode = true;
      this.etudiantId = Number(id);
      this.etudiantService.getById(this.etudiantId).subscribe(data => {
        this.etudiantForm.patchValue(data);
      });
    }
  }

  submit(): void {
    if (this.etudiantForm.valid) {
      const etudiant: Etudiant = this.etudiantForm.value;
      
      if (this.isEditMode && this.etudiantId) {
        this.etudiantService.update(this.etudiantId, etudiant).subscribe(() => {
          this.router.navigate(['/etudiants']);
        });
      } else {
        this.etudiantService.create(etudiant).subscribe(() => {
          this.router.navigate(['/etudiants']);
        });
      }
    }
  }
}