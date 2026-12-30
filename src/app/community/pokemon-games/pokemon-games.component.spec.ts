import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import PokemonGamesComponent from './pokemon-games.component';
import { PokemonGame } from './pokemon-game.interface';

describe('PokemonGamesComponent', () => {
  let component: PokemonGamesComponent;
  let fixture: ComponentFixture<PokemonGamesComponent>;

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
      imports: [PokemonGamesComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    fixture = TestBed.createComponent(PokemonGamesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have random border colors defined', () => {
    expect(component.containerBorderColor()).toBeTruthy();
    expect(component.getCardBorderColor('test-1')).toBeTruthy();
  });

  it('should correctly return 1, 2, or 3 images from getGameImages', () => {
    expect(component.getGameImages(mockGame)).toEqual(['red.webp', 'blue.webp', 'yellow.webp']);

    const twoImagesGame: PokemonGame = { ...mockGame, img3: undefined };
    expect(component.getGameImages(twoImagesGame)).toEqual(['red.webp', 'blue.webp']);

    const singleImageGame: PokemonGame = { ...mockGame, img2: undefined, img3: undefined };
    expect(component.getGameImages(singleImageGame)).toEqual(['red.webp']);
  });

  it('should open and close modal description', (done) => {
    component.showDescription(mockGame);
    setTimeout(() => {
      expect(component.selectedPokemonGame()).toEqual(mockGame);
      component.closeDescription();
      expect(component.selectedPokemonGame()).toBeNull();
      done();
    }, 10);
  });
});
