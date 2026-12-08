import { Injectable } from '@angular/core';
import { Conference } from './conference';

@Injectable({ providedIn: 'root' })
export class ConferenceStore {
  readonly conferences: Conference[] = [
    { id: 1, title: 'Angular en pratique', description: 'Composants, signals et contrôle de flux',
      date: new Date('2027-01-15T09:00:00'), place: 'Tunis', maxParticipants: 100, nbParticipants: 60 },
    { id: 2, title: 'Intelligence artificielle', description: 'IA générative pour les développeurs',
      date: new Date('2027-02-10T14:00:00'), place: 'Sousse', maxParticipants: 50, nbParticipants: 45 },
    { id: 3, title: 'Cybersécurité', description: 'Bonnes pratiques du développement web',
      date: new Date('2027-03-05T10:00:00'), place: 'Sfax', maxParticipants: 30, nbParticipants: 30 },
    { id: 4, title: 'Conférence passée', description: 'Ne doit pas apparaître',
      date: new Date('2025-05-01T10:00:00'), place: 'Tunis', maxParticipants: 30, nbParticipants: 10 }
  ];

  findById(id: string | number): Conference | undefined {
    return this.conferences.find(conference => conference.id === Number(id));
  }

  register(id: string | number): boolean {
    const conference = this.findById(id);
    if (!conference || conference.nbParticipants >= conference.maxParticipants) return false;
    conference.nbParticipants++;
    return true;
  }
}
