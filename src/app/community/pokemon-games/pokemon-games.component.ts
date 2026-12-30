import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { switchMap } from 'rxjs';
import { PokemonGame } from "./pokemon-game.interface";
import { PokemonGameModalComponent } from "./pokemon-game-modal/pokemon-game-modal.component";
import { RatingHydrationService } from "../../utils/rating-bar/service/rating-hydration.service";
import { ImageUrlPipe } from "../../utils/pipes/image-url.pipe";

const BORDER_COLORS = [
  '#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6',
  '#ec4899', '#06b6d4', '#f97316', '#84cc16', '#14b8a6',
  '#6366f1', '#a855f7', '#d946ef', '#0ea5e9', '#eab308'
];

@Component({
    selector: 'app-pokemon-games',
    imports: [PokemonGameModalComponent, ImageUrlPipe],
    templateUrl: './pokemon-games.component.html',
    styleUrls: ['./pokemon-games.component.css']
})
export default class PokemonGamesComponent implements OnInit {
  private http = inject(HttpClient);
  private ratingHydration = inject(RatingHydrationService);

  readonly pokemonGames = signal<PokemonGame[]>([]);
  private originalPokemonGames: PokemonGame[] = [];
  readonly selectedPokemonGame = signal<PokemonGame | null>(null);
  readonly containerBorderColor = signal<string>(this.getRandomColor());
  private cardColors = new Map<string, string>();

  ngOnInit(): void {
    this.loadPokemonGames();
  }

  loadPokemonGames(): void {
    this.http.get<{ pokemonGames: PokemonGame[] }>('assets/data/pokemon-games.json').pipe(
      switchMap(data => this.ratingHydration.hydrateRatings(data.pokemonGames))
    ).subscribe({
      next: (hydrated) => {
        this.originalPokemonGames = hydrated as PokemonGame[];
        this.pokemonGames.set(this.originalPokemonGames);
      },
      error: (err) => {
        console.error('Failed to load pokemon games:', err);
      },
    });
  }

  getRandomColor(): string {
    return BORDER_COLORS[Math.floor(Math.random() * BORDER_COLORS.length)];
  }

  getCardBorderColor(id: string): string {
    if (!this.cardColors.has(id)) {
      this.cardColors.set(id, this.getRandomColor());
    }
    return this.cardColors.get(id)!;
  }

  getGameImages(game: PokemonGame): string[] {
    const images: string[] = [];
    if (game.img1) images.push(game.img1);
    if (game.img2) images.push(game.img2);
    if (game.img3) images.push(game.img3);
    return images;
  }

  showDescription(pokemonGame: PokemonGame, event?: MouseEvent): void {
    if (event) {
      event.stopPropagation();
    }
    setTimeout(() => {
      this.selectedPokemonGame.set(pokemonGame);
    }, 0);
  }

  closeDescription(): void {
    this.selectedPokemonGame.set(null);
  }
}
