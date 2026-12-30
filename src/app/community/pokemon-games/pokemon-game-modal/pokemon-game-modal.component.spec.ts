import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PokemonGameModalComponent } from './pokemon-game-modal.component';

describe('PokemonGameModalComponent', () => {
  let component: PokemonGameModalComponent;
  let fixture: ComponentFixture<PokemonGameModalComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [PokemonGameModalComponent]
    });
    fixture = TestBed.createComponent(PokemonGameModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
