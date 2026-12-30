import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { PokemonGameModalComponent } from './pokemon-game-modal.component';
import { PokemonGame } from '../pokemon-game.interface';

describe('PokemonGameModalComponent', () => {
  let component: PokemonGameModalComponent;
  let fixture: ComponentFixture<PokemonGameModalComponent>;

  const mockGame: PokemonGame = {
    id: 'test-1',
    name: 'Pokemon Red/Blue/Yellow',
    img1: 'red.webp',
    img2: 'blue.webp',
    img3: 'yellow.webp',
    description: 'Why play it description',
    description2: 'Keep in mind description',
    fraserdescription: 'Fraser review',
    rating: [1, 2, 3],
    newsletter: true
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [PokemonGameModalComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    fixture = TestBed.createComponent(PokemonGameModalComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('selectedPokemonGame', mockGame);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should return all available game images', () => {
    expect(component.getGameImages(mockGame)).toEqual(['red.webp', 'blue.webp', 'yellow.webp']);

    const singleImageGame: PokemonGame = { ...mockGame, img2: undefined, img3: undefined };
    expect(component.getGameImages(singleImageGame)).toEqual(['red.webp']);
  });

  it('should render game title and review sections without emojis or Community Rating heading', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h2')?.textContent).toContain('Pokemon Red/Blue/Yellow');
    expect(compiled.querySelector('.play-section')?.textContent).toContain('Why play it description');
    expect(compiled.querySelector('.keep-in-mind-section')?.textContent).toContain('Keep in mind description');
    expect(compiled.textContent).not.toContain('Community Rating');
  });

  it('should toggle Fraser two cents when clicking the two cents button', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(component.showFrasersTwoCents()).toBeFalse();
    expect(compiled.querySelector('.two-cents-btn')).toBeTruthy();
    expect(compiled.querySelector('.fraser-content-revealed')).toBeNull();

    component.toggleTwoCents();
    fixture.detectChanges();

    expect(component.showFrasersTwoCents()).toBeTrue();
    expect(compiled.querySelector('.two-cents-btn')).toBeNull();
    expect(compiled.querySelector('.fraser-content-revealed')?.textContent).toContain("Fraser's Two Cents");
    expect(compiled.querySelector('.fraser-content-revealed')?.textContent).toContain('Fraser review');
  });

  it('should emit close when close is triggered', () => {
    spyOn(component.close, 'emit');
    component.onPopState();
    expect(component.close.emit).toHaveBeenCalled();
  });
});
