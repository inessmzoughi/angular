import { Component, computed, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ConferenceStore } from '../models/conference-store';

@Component({
  selector: 'app-inscription-conference',
  imports: [RouterLink, DatePipe],
  templateUrl: './inscription-conference.html',
  styleUrl: './inscription-conference.css',
})
export class InscriptionConference {
  readonly id = input.required<string>();
  readonly title = input('');
  private readonly store = inject(ConferenceStore);
  private readonly router = inject(Router);
  readonly conference = computed(() => this.store.findById(this.id()));

  confirmRegistration(): void {
    if (this.store.register(this.id())) {
      void this.router.navigate(['/confirmation', this.id()]);
    }
  }
}
