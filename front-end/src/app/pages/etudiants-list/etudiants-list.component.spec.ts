import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EtudiantsListComponent } from './etudiants-list.component';
import { EtudiantService } from '../../core/service/etudiant.service';
import { of } from 'rxjs';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations'; // Pour éviter l'erreur NoopAnimations
import { RouterTestingModule } from '@angular/router/testing';

describe('EtudiantsListComponent', () => {
  let component: EtudiantsListComponent;
  let fixture: ComponentFixture<EtudiantsListComponent>;
  let mockService: any;

  beforeEach(async () => {
    // On mocke le service pour ne pas appeler le vrai backend
    mockService = {
      getAll: jest.fn().mockReturnValue(of([
        { id: 1, firstName: 'Harry', lastName: 'Potter', email: 'h@p.com' }
      ])),
      delete: jest.fn().mockReturnValue(of(void 0))
    };

    await TestBed.configureTestingModule({
      imports: [
        EtudiantsListComponent, // Composant Standalone
        BrowserAnimationsModule, 
        RouterTestingModule
      ],
      providers: [
        { provide: EtudiantService, useValue: mockService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(EtudiantsListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges(); // Déclenche le ngOnInit
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load etudiants on init', () => {
    expect(mockService.getAll).toHaveBeenCalled();
    expect(component.etudiants.length).toBe(1);
    expect(component.etudiants[0].firstName).toBe('Harry');
  });
});