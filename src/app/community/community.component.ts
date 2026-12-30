import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { ImageUrlPipe } from "../utils/pipes/image-url.pipe";
import { TierData } from "../misc/pokemon/pokemon.interface";
import {NgOptimizedImage} from "@angular/common";

@Component({
    selector: 'app-community',
  imports: [RouterLink, ImageUrlPipe, NgOptimizedImage],
    templateUrl: './community.component.html',
    styleUrls: ['./community.component.css']
})
export default class CommunityComponent implements OnInit {
  private http = inject(HttpClient);
  readonly randomPokemonImage = signal<string>('0050Diglett-Alola.png');

  ngOnInit(): void {
    this.http.get<TierData>('assets/data/pokemon.json').subscribe({
      next: (tierData) => {
        const allPokemon = Object.values(tierData).flat();
        if (allPokemon.length > 0) {
          const randomIndex = Math.floor(Math.random() * allPokemon.length);
          const chosen = allPokemon[randomIndex];
          if (chosen && chosen.image) {
            this.randomPokemonImage.set(chosen.image);
          }
        }
      },
      error: (err) => console.error('Failed to load pokemon for random display', err)
    });
  }
}
