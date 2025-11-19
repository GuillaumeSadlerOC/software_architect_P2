import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MaterialModule } from '../../shared/material.module';
import { EtudiantService } from '../../core/service/etudiant.service';
import { Etudiant } from '../../core/models/Etudiant';

@Component({
  selector: 'app-etudiants-list',
  standalone: true,
  imports: [CommonModule, MaterialModule, RouterModule],
  templateUrl: './etudiants-list.component.html',
  styleUrls: ['./etudiants-list.component.css']
})
export class EtudiantsListComponent implements OnInit {
  etudiants: Etudiant[] = [];
  displayedColumns: string[] = ['firstName', 'lastName', 'email', 'actions'];

  constructor(private etudiantService: EtudiantService) {}

  ngOnInit(): void {
    this.loadEtudiants();
  }

  loadEtudiants(): void {
    this.etudiantService.getAll().subscribe(data => {
      this.etudiants = data;
    });
  }

  deleteEtudiant(id: number): void {
    if(confirm("Êtes-vous sûr de vouloir supprimer cet étudiant ?")) {
      this.etudiantService.delete(id).subscribe(() => {
        this.loadEtudiants();
      });
    }
  }
}