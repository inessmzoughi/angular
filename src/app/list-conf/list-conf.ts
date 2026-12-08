import { Component, inject } from '@angular/core';
import { DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Conference } from '../models/conference';
import { ConferenceStore } from '../models/conference-store';
import { Conf } from './conf/conf';

@Component({
  selector: 'app-list-conf',
  imports: [FormsModule, NgClass, UpperCasePipe, DatePipe, Conf, RouterLink, RouterOutlet],
  templateUrl: './list-conf.html',
  styleUrl: './list-conf.css'
})
export class ListConf {
  private readonly store = inject(ConferenceStore);
  searchText = '';
  selectedConference: Conference | null = null;

  get conferences(): Conference[] {
    return this.store.conferences;
  }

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
    this.store.register(c.id);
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
