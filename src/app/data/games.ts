export interface Game {
  id: number;
  cover: string;
  label: string;
  type: string;
  price: string;
}

export const GAMES: Game[] = [
  { id: 1, cover: 'assets/ac-cover.jpg', label: "Assassin's Creed", type: 'Digital PS5', price: 'R$ 249,90' },
  { id: 2, cover: 'assets/bt-1.jpg', label: 'Battlefield 1', type: 'Digital PS4', price: 'R$ 99,90' },
  { id: 3, cover: 'assets/bt-4.jpg', label: 'Battlefield 4', type: 'Digital PS4', price: 'R$ 59,90' },
  { id: 4, cover: 'assets/bt-5.jpg', label: 'Battlefield V', type: 'Digital PS5', price: 'R$ 149,90' },
  { id: 5, cover: 'assets/bt-bad-company-2.jpg', label: 'Battlefield: Bad Company 2', type: 'Digital PS3', price: 'R$ 39,90' },
  { id: 6, cover: 'assets/bt-hardline.jpg', label: 'Battlefield Hardline', type: 'Digital PS4', price: 'R$ 69,90' },
];
