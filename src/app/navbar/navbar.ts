import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  links = [
    { label: 'Accueil', target: '/list-conf' },
    { label: 'Profil', target: '/profile' },
    { label: 'Conférences', target: '/list-conf' },
    { label: 'Amis', target: '/friends' },
    { label: 'Notifications', target: '/notifications' }
  ];
}
