import { Component, OnInit, inject, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { HttpClient } from "@angular/common/http";
import { switchMap } from 'rxjs';
import {PokemonGame} from "./pokemon-game.interface";
import {PokemonGameModalComponent} from "./pokemon-game-modal/pokemon-game-modal.component";
import {RatingHydrationService} from "../../utils/rating-bar/service/rating-hydration.service";
import {ImageUrlPipe} from "../../utils/pipes/image-url.pipe";

@Component({
    selector: 'app-pokemon-games',
    imports: [NgOptimizedImage, PokemonGameModalComponent, ImageUrlPipe],
    templateUrl: './pokemon-games.component.html',
    styleUrls: ['./pokemon-games.component.css']
})
export default class PokemonGamesComponent implements OnInit {
  private http = inject(HttpClient);
  private ratingHydration = inject(RatingHydrationService);

  readonly pokemonGames = signal<PokemonGame[]>([]);
  private originalPokemonGames: PokemonGame[] = [];
  readonly selectedPokemonGame = signal<PokemonGame | null>(null);

  ngOnInit(): void {
    this.loadPokemonGames();
  }

  loadPokemonGames(): void {
    this.http.get<{ pokemonGames: PokemonGame[] }>('assets/data/pokemon-games.json').pipe(
      switchMap(data => this.ratingHydration.hydrateRatings(data.pokemonGames))
    ).subscribe({
      next: (hydrated) => {
        this.originalPokemonGames = hydrated as PokemonGame[];
      },
      error: (err) => {
        console.error('Failed to load pokemon games:', err);
      },
    });
  }

  showDescription(pokemonGame: PokemonGame): void {
    setTimeout(() => {
      this.selectedPokemonGame.set(pokemonGame);
    }, 0);
  }

  closeDescription(): void {
    this.selectedPokemonGame.set(null);
  }
}
