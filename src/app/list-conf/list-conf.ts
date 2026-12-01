import { Component } from '@angular/core';
import { DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../models/conference';
import { Conf } from './conf/conf';

@Component({
  selector: 'app-list-conf',
  imports: [FormsModule, NgClass, UpperCasePipe, DatePipe, Conf],
  templateUrl: './list-conf.html',
  styleUrl: './list-conf.css'
})
export class ListConf {
  searchText = '';
  selectedConference: Conference | null = null;

  conferences: Conference[] = [
    { id: 1, title: 'Angular en pratique', description: 'Composants, signals et contrôle de flux',
      date: new Date('2027-01-15T09:00:00'), place: 'Tunis', maxParticipants: 100, nbParticipants: 60 },
    { id: 2, title: 'Intelligence artificielle', description: 'IA générative pour les développeurs',
      date: new Date('2027-02-10T14:00:00'), place: 'Sousse', maxParticipants: 50, nbParticipants: 45 },
    { id: 3, title: 'Cybersécurité', description: 'Bonnes pratiques du développement web',
      date: new Date('2027-03-05T10:00:00'), place: 'Sfax', maxParticipants: 30, nbParticipants: 30 },
    { id: 4, title: 'Conférence passée', description: 'Ne doit pas apparaître',
      date: new Date('2025-05-01T10:00:00'), place: 'Tunis', maxParticipants: 30, nbParticipants: 10 }
  ];

  // conférences à venir, filtrées par le texte de recherche
  get filteredConferences(): Conference[] {
    const text = this.searchText.trim().toLowerCase();
    const now = new Date();
    return this.conferences.filter(c =>
      c.date >= now && c.title.toLowerCase().includes(text)
    );
  }

  remainingPlaces(c: Conference): number {
    return c.maxParticipants - c.nbParticipants;
  }

  buttonClass(c: Conference): string {
    const remaining = this.remainingPlaces(c);
    if (remaining === 0) return 'btn-red';
    if (remaining < 10) return 'btn-orange';
    return 'btn-green';
  }

  register(c: Conference): void {
    if (this.remainingPlaces(c) > 0) {
      c.nbParticipants++;
    }
  }

  selectConference(c: Conference): void {
    this.selectedConference = c;
  }

  reserveSelectedConference(c: Conference): void {
    this.register(c);
    this.returnToList();
  }

  returnToList(): void {
    this.selectedConference = null;
  }
}
