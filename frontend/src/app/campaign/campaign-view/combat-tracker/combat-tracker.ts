import { Component, ElementRef, inject, OnInit, signal, viewChild } from '@angular/core';
import { NpcCard } from './npc-card/npc-card';
import { INpcHpChange } from './interfaces/npc-hp-change';
import { INpc } from './interfaces/npc';
import { NewNpcForm } from './new-npc-form/new-npc-form';
import { INewNpcFormDetails } from './new-npc-form/new-npc-form-details';
import { CombatTrackerService } from './services/combat-tracker-service';
import { IHpChangeDto } from './interfaces/hp-change-dto';
import { ActivatedRoute } from '@angular/router';
import { INewNpcRequest } from './services/new-npc-request';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-combat-tracker',
  imports: [NpcCard, NewNpcForm],
  templateUrl: './combat-tracker.html',
  styleUrl: './combat-tracker.css',
})
export class CombatTracker implements OnInit {
  newNpcDialog = viewChild<ElementRef<HTMLDialogElement>>('modal');
  deleteAllNpcsDialog = viewChild<ElementRef<HTMLDialogElement>>('deleteModal');
  pendingHpChanges: Record<number, number> = {};
  resetCounter = 0;

  combatTrackerService = inject(CombatTrackerService);

  private route = inject(ActivatedRoute);
  campaignId = Number(this.route.parent?.snapshot.paramMap.get('id'));

  npcData = signal<INpc[]>([]);
  isLoading = signal(true);
  isDeleting = signal(false);
  skeletonItems = Array.from({ length: 25 });

  ngOnInit() {
    this.refreshData();
  }

  createNewNpc(npcDetails: INewNpcFormDetails) {
    const npcRequest: INewNpcRequest = {
      name: npcDetails.name,
      hp: Number(npcDetails.hp),
      amountToCreate: Number(npcDetails.amountToCreate),
    };

    this.combatTrackerService.createNewNpc(npcRequest, this.campaignId).subscribe({
      next: () => {
        this.refreshData();

        this.newNpcDialog()?.nativeElement.close();
      },
      error: (error) => {
        console.error(error);
      },
    });
  }

  refreshData() {
    this.isLoading.set(true);

    this.combatTrackerService
      .getAllNpcsForCampaign(this.campaignId)
      .pipe(
        finalize(() => {
          this.isLoading.set(false);
        }),
      )
      .subscribe({
        next: (data) => {
          this.npcData.set(data);
        },
        error: (err) => {
          console.error(err);
        },
      });
  }

  updateTrackedHpList(payload: INpcHpChange) {
    if (payload.hpChangeAmount === null) {
      delete this.pendingHpChanges[payload.id];
    } else {
      this.pendingHpChanges[payload.id] = payload.hpChangeAmount;
    }
  }

  submitHpChanges() {
    const payload = Object.entries(this.pendingHpChanges).map(
      ([key, value]) =>
        ({
          id: Number(key),
          hpAmountChanged: value,
        }) as IHpChangeDto,
    );

    this.combatTrackerService.updateNpcHp(payload, this.campaignId).subscribe({
      next: () => {
        this.resetFields();
        this.refreshData();
      },
      error: (error) => {
        console.error(error);
      },
    });
  }

  resetFields() {
    this.resetCounter++;
    this.pendingHpChanges = {};
  }

  deleteNpc(id: number) {
    this.combatTrackerService.deleteNpc(id, this.campaignId).subscribe({
      next: () => {
        this.refreshData();
      },
      error: (error) => {
        console.error(error);
      },
    });
  }

  deleteAllNpcs() {
    this.isDeleting.set(true);

    this.combatTrackerService
      .deleteAllNpcs(this.campaignId)
      .pipe(
        finalize(() => {
          this.deleteAllNpcsDialog()?.nativeElement.close();
          this.isDeleting.set(false);
        }),
      )
      .subscribe({
        next: () => {
          this.refreshData();
        },
        error: (err) => {
          console.error(err);
        },
      });
  }
}
