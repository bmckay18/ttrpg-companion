import { Component, ElementRef, inject, OnInit, signal, viewChild } from '@angular/core';
import { CampaignListService } from './campaign-list-service';
import { DatePipe } from '@angular/common';
import { NewCampaignForm } from './new-campaign-form/new-campaign-form';
import { ICampaign } from './campaign-interface';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-campaign',
  imports: [NewCampaignForm, DatePipe],
  templateUrl: './campaign.html',
  styleUrl: './campaign.css',
})
export class Campaign implements OnInit {
  campaignListService = inject(CampaignListService);
  router = inject(Router);
  campaigns = signal<ICampaign[]>([]);

  newCampaignModal = viewChild<ElementRef<HTMLDialogElement>>('modal');
  inputField = viewChild<ElementRef<HTMLInputElement>>('searchInput');

  isLoading = signal(true);

  ngOnInit(): void {
    this.searchCampaigns('');
  }

  createCampaign(campaignName: string) {
    this.campaignListService.createCampaign(campaignName).subscribe({
      next: () => {
        this.newCampaignModal()?.nativeElement.close();

        const currentSearch = this.inputField()!.nativeElement.value;

        this.searchCampaigns(currentSearch);
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  searchCampaigns(searchTerm: string) {
    this.isLoading.set(true);

    this.campaignListService
      .getCampaignList(searchTerm.trim().toLowerCase())
      .pipe(
        finalize(() => {
          this.isLoading.set(false);
        }),
      )
      .subscribe({
        next: (data) => {
          this.campaigns.set(data);
        },
        error: (error) => {
          console.error(error);
        },
      });
  }

  resetSearch() {
    if (!this.inputField()) {
      return;
    }

    this.searchCampaigns('');

    this.inputField()!.nativeElement.value = '';
  }

  openCampaign(id: number) {
    this.router.navigate(['/app/campaigns', id]);
  }
}
