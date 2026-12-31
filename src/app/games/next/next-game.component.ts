import { Component } from '@angular/core';

@Component({
    selector: 'app-next',
    imports: [],
    templateUrl: './next-game.component.html',
    styleUrls: ['./next-game.component.css']
})
export default class NextGameComponent {
  readonly playstationgames = [
    'Hardspace Shipbreaker',
    'Humanity',
    "Baldur's Gate 3",
    'GTA IV'
  ];
  readonly switchgames = [
    'Unsighted',
    'Live a Live',
    'Garden Story',
    'Oneshot',
    'Paranormasight',
    'Psuedoregalia',
    'Duelists of Eden',
    'Windswept'
  ];
  readonly pcgames = [
    'Papers Please',
    'Misericorde',
    'Lunistice',
    'Pokemon Infinite Fusion',
    'Shadows of Doubt',
    'Yellow Taxi Goes Vroom',
    'Zeroranger',
    'Quantum Witch',
    'Arctic eggs',
    'Tactical breach wizards',
    'The Forgotten City',
    'Stephen\'s Sausage Rolls',
    'The Dark Queen of Mortholme',
    'Noita',
    'Rimworld',
    'The Roottrees are Dead',
    'Opus Magnum',
    'Hypnospace Outlaw',
    'Esoteric Ebb',
    'Heart of the Tower',
    'Rhythm Doctor',
    'Taiyaki Fabulous Museum of Fish',
    'D-Topia',
    'Sir We Have an Orc Problem',
    'Emuurom',
    'Blood Letter',
    'Sandustry',
    "Wilmot's Warehouse",
    'Future? No Thanks',
    'Knytt Classic',
    'Woim',
    'Satisfactory',
    'Lorelai and the Laser Eyes',
    'Pengiun Colony',
    'Foundation',
    'Rayman Redemption',
    'The Message From Deep Space',
    'The Incident at Galley House'
  ];
}
