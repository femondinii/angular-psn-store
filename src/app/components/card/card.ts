import { Component, Input } from '@angular/core';
import { CardLabel } from './card-label/card-label';
import { CardPricing } from './card-pricing/card-pricing';

@Component({
  imports: [CardLabel, CardPricing],
  selector: 'app-card',
  styleUrl: './card.css',
  templateUrl: './card.html',
})
export class Card {
  @Input() gameCover: string = "";
  @Input() gameLabel: string = "";
  @Input() gameType: string = "Digital PS5";
  @Input() gamePrice: string = "R$ 299,99";
}
