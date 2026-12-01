import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Conference } from '../../models/conference';

@Component({
  selector: 'app-conf',
  imports: [DatePipe],
  templateUrl: './conf.html',
  styleUrl: './conf.css',
})
export class Conf {
  @Input() conference: Conference | null = null;
  @Output() reserve = new EventEmitter<Conference>();
  @Output() back = new EventEmitter<void>();

  reservePlace(): void {
    if (this.conference && this.conference.nbParticipants < this.conference.maxParticipants) {
      this.reserve.emit(this.conference);
    }
  }
}
