import { Component, OnDestroy, OnInit, input, output, signal } from '@angular/core';
import { ClickedOutsideDirective } from "../../../utils/directives/clicked-outside.directive";
import { PokemonGame } from "../pokemon-game.interface";
import { RatingBarComponent } from "../../../utils/rating-bar/rating-bar.component";
import { CloseButtonComponent } from "../../../utils/close-button/close-button.component";
import { ImageUrlPipe } from "../../../utils/pipes/image-url.pipe";

const MODAL_BORDER_COLORS = [
  '#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6',
  '#ec4899', '#06b6d4', '#f97316', '#84cc16', '#14b8a6',
  '#6366f1', '#a855f7', '#d946ef', '#0ea5e9', '#eab308'
];

@Component({
    selector: 'app-pokemon-game-modal',
    imports: [ClickedOutsideDirective, RatingBarComponent, CloseButtonComponent, ImageUrlPipe],
    templateUrl: './pokemon-game-modal.component.html',
    styleUrls: ['./pokemon-game-modal.component.css'],
    host: { '(window:popstate)': 'onPopState()' }
})
export class PokemonGameModalComponent implements OnInit, OnDestroy {
  readonly selectedPokemonGame = input<PokemonGame | undefined>(undefined);
  readonly close = output<void>();
  readonly showFrasersTwoCents = signal<boolean>(false);
  readonly modalBorderColor = signal<string>(this.getRandomColor());

  ngOnInit() {
    history.pushState({ modal: true }, '');
    this.modalBorderColor.set(this.getRandomColor());
  }

  onPopState() {
    this.close.emit();
  }

  ngOnDestroy() {
    if (window.history.state?.modal) {
      history.back();
    }
  }

  getRandomColor(): string {
    return MODAL_BORDER_COLORS[Math.floor(Math.random() * MODAL_BORDER_COLORS.length)];
  }

  toggleTwoCents() {
    this.showFrasersTwoCents.update(v => !v);
  }

  getGameImages(game: PokemonGame): string[] {
    const images: string[] = [];
    if (game.img1) images.push(game.img1);
    if (game.img2) images.push(game.img2);
    if (game.img3) images.push(game.img3);
    return images;
  }
}
