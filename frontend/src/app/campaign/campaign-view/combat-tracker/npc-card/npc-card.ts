import { Component, ElementRef, input, OnChanges, output, viewChild } from '@angular/core';
import { INpc } from '../interfaces/npc';
import { INpcHpChange } from '../interfaces/npc-hp-change';

@Component({
  selector: 'app-npc-card',
  imports: [],
  templateUrl: './npc-card.html',
  styleUrl: './npc-card.css',
})
export class NpcCard implements OnChanges {
  npcData = input<INpc | null>(null);
  resetTrigger = input(0);
  isLoading = input<boolean>();

  hpChanged = output<INpcHpChange>();
  isDeleted = output<number>();

  isBulkUpdate = false;

  inputField = viewChild<ElementRef<HTMLInputElement>>('hpChangedField');

  updateHp(amount: string) {
    const npc = this.npcData();

    if (!npc) return;

    let parsedNumber: number | null = Number(amount);

    if (Number.isNaN(parsedNumber) || parsedNumber === 0) {
      parsedNumber = null;
    }

    this.hpChanged.emit({
      id: npc.id,
      hpChangeAmount: parsedNumber,
      bulkUpdate: this.isBulkUpdate,
    });
  }

  ngOnChanges() {
    if (this.inputField()) {
      this.inputField()!.nativeElement.value = '';
    }
  }

  applyBulkUpdateStatus(status: boolean) {
    this.isBulkUpdate = status;

    if (status) {
      this.updateHp('0');
      this.inputField()!.nativeElement.value = '';
    }
  }
}
