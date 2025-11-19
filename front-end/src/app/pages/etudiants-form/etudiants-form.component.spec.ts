import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EtudiantsFormComponent } from './etudiants-form.component';
import { EtudiantService } from '../../core/service/etudiant.service';
import { of } from 'rxjs';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RouterTestingModule } from '@angular/router/testing';
import { ActivatedRoute } from '@angular/router';

describe('EtudiantsFormComponent', () => {
  let component: EtudiantsFormComponent;
  let fixture: ComponentFixture<EtudiantsFormComponent>;
  let mockService: any;

  beforeEach(async () => {
    mockService = {
      create: jest.fn().mockReturnValue(of({ id: 1 })),
      update: jest.fn().mockReturnValue(of({ id: 1 })),
      getById: jest.fn().mockReturnValue(of({ id: 1, firstName: 'Harry', lastName: 'Potter', email: 'h@p.com' }))
    };

    await TestBed.configureTestingModule({
      imports: [
        EtudiantsFormComponent,
        BrowserAnimationsModule,
        RouterTestingModule
      ],
      providers: [
        { provide: EtudiantService, useValue: mockService },
        // On simule une URL sans ID (Mode Création)
        { 
          provide: ActivatedRoute, 
          useValue: { snapshot: { paramMap: { get: () => null } } } 
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(EtudiantsFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call create service on submit', () => {
    // Remplir le formulaire
    component.etudiantForm.setValue({
      firstName: 'Ron',
      lastName: 'Weasley',
      email: 'ron@weasley.com'
    });

    // Valider
    component.submit();

    // Vérifier
    expect(mockService.create).toHaveBeenCalled();
  });
});