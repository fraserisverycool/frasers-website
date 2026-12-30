import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import CommunityComponent from './community.component';

describe('CommunityComponent', () => {
  let component: CommunityComponent;
  let fixture: ComponentFixture<CommunityComponent>;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [CommunityComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([])
      ]
    });
    httpTesting = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(CommunityComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('should create and load a random pokemon image from tier data', () => {
    fixture.detectChanges();
    const req = httpTesting.expectOne('assets/data/pokemon.json');
    expect(req.request.method).toBe('GET');
    req.flush({
      S: [
        { name: 'Pikachu', number: '0025', image: '250px-0025Pikachu.png', description: '', types: ['Electric'] }
      ]
    });

    expect(component.randomPokemonImage()).toBe('250px-0025Pikachu.png');
  });
});
