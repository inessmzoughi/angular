import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConferenceStore } from '../models/conference-store';

@Component({
  selector: 'app-confirmation',
  imports: [RouterLink],
  templateUrl: './confirmation.html',
  styleUrl: './confirmation.css',
})
export class Confirmation {
  readonly id = input.required<string>();
  private readonly store = inject(ConferenceStore);
  readonly conference = computed(() => this.store.findById(this.id()));
}
