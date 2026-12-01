import { Component } from '@angular/core';

@Component({
  selector: 'app-notification-list',
  imports: [],
  templateUrl: './notification-list.html',
  styleUrl: './notification-list.css',
})
export class NotificationList {
  notifications = [
    'Amine s’est inscrit à Angular en pratique.',
    'La conférence Intelligence artificielle approche.'
  ];
}
