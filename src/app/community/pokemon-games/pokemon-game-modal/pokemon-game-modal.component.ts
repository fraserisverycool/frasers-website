import { Component, OnDestroy, OnInit, input, output } from '@angular/core';
import { NgOptimizedImage, NgStyle } from '@angular/common';
import {ClickedOutsideDirective} from "../../../utils/directives/clicked-outside.directive";
import {PokemonGame} from "../pokemon-game.interface";
import {RatingBarComponent} from "../../../utils/rating-bar/rating-bar.component";
import {CloseButtonComponent} from "../../../utils/close-button/close-button.component";
import {ImageUrlPipe} from "../../../utils/pipes/image-url.pipe";

@Component({
    selector: 'app-pokemon-game-modal',
    imports: [NgStyle, ClickedOutsideDirective, NgOptimizedImage, RatingBarComponent, CloseButtonComponent, ImageUrlPipe],
    templateUrl: './pokemon-game-modal.component.html',
    styleUrls: ['./pokemon-game-modal.component.css'],
    host: { '(window:popstate)': 'onPopState()' }
})
export class PokemonGameModalComponent implements OnInit, OnDestroy {
  readonly selectedPokemonGame = input<PokemonGame | undefined>(undefined);
  readonly close = output<void>();

  ngOnInit() {
    history.pushState({ modal: true }, '');
  }

  onPopState() {
    this.close.emit();
  }

  ngOnDestroy() {
    if (window.history.state?.modal) {
      history.back();
    }
  }
}
