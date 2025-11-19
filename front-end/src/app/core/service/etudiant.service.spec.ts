import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { EtudiantService } from './etudiant.service';
import { Etudiant } from '../models/Etudiant';

describe('EtudiantService', () => {
  let service: EtudiantService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [EtudiantService]
    });
    service = TestBed.inject(EtudiantService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should retrieve all etudiants via GET', () => {
    const dummyEtudiants: Etudiant[] = [
      { id: 1, firstName: 'Harry', lastName: 'Potter', email: 'h@p.com' },
      { id: 2, firstName: 'Ron', lastName: 'Weasley', email: 'r@w.com' }
    ];

    service.getAll().subscribe(etudiants => {
      expect(etudiants.length).toBe(2);
      expect(etudiants).toEqual(dummyEtudiants);
    });

    const req = httpMock.expectOne('/api/etudiants');
    expect(req.request.method).toBe('GET');
    req.flush(dummyEtudiants);
  });

  it('should create an etudiant via POST', () => {
    const newEtudiant: Etudiant = { lastName: 'Granger', firstName: 'Hermione', email: 'h@g.com' };
    const returnedEtudiant: Etudiant = { id: 3, ...newEtudiant };

    service.create(newEtudiant).subscribe(etudiant => {
      expect(etudiant).toEqual(returnedEtudiant);
    });

    const req = httpMock.expectOne('/api/etudiants');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(newEtudiant);
    req.flush(returnedEtudiant);
  });

  it('should update an etudiant via PUT', () => {
    const etudiant: Etudiant = { id: 1, lastName: 'Potter', firstName: 'Harry', email: 'h@p.com' };

    service.update(1, etudiant).subscribe(response => {
      expect(response).toEqual(etudiant);
    });

    const req = httpMock.expectOne('/api/etudiants/1');
    expect(req.request.method).toBe('PUT');
    req.flush(etudiant);
  });

  it('should delete an etudiant via DELETE', () => {
    service.delete(1).subscribe(response => {
      expect(response).toBeNull(); // ou toBeUndefined selon ce que retourne ton backend pour void
    });

    const req = httpMock.expectOne('/api/etudiants/1');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});