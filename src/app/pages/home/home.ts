import { Component } from '@angular/core';
import { Card } from '../../components/card/card';
import { GAMES } from '../../data/games';

@Component({
  imports: [Card],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  protected readonly games = GAMES;
}
