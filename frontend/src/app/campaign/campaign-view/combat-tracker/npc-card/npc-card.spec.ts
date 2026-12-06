import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NpcCard } from './npc-card';
import { INpc } from '../interfaces/npc';
import { INpcHpChange } from '../interfaces/npc-hp-change';
import { apply } from '@angular/forms/signals';

describe('NpcCard', () => {
  let component: NpcCard;
  let fixture: ComponentFixture<NpcCard>;

  const mockNpc: INpc = {
    id: 1,
    name: 'James',
    currentHp: 5,
    maxHp: 10,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NpcCard],
    }).compileComponents();

    fixture = TestBed.createComponent(NpcCard);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('npcData', mockNpc);
    fixture.detectChanges();

    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('updateHp', () => {
    it('should emit hp changed object for valid value', () => {
      const emitSpy = vi.fn();

      const expectedResult: INpcHpChange = {
        id: 1,
        hpChangeAmount: 15,
        bulkUpdate: false
      };

      component.hpChanged.subscribe(emitSpy);

      component.updateHp('15');

      expect(emitSpy).toHaveBeenCalledWith(expectedResult);
    });

    it('should set hp changed amount to null for invalid input', () => {
      const emitSpy = vi.fn();

      const expectedResult: INpcHpChange = {
        id: 1,
        hpChangeAmount: null,
        bulkUpdate: false
      };

      component.hpChanged.subscribe(emitSpy);

      component.updateHp('abc');

      expect(emitSpy).toHaveBeenCalledWith(expectedResult);
    });

    it('should set hp changed amount to null for string 0 input', () => {
      const emitSpy = vi.fn();

      const expectedResult: INpcHpChange = {
        id: 1,
        hpChangeAmount: null,
        bulkUpdate: false
      };

      component.hpChanged.subscribe(emitSpy);

      component.updateHp('0');

      expect(emitSpy).toHaveBeenCalledWith(expectedResult);
    });
  });

  describe('ngOnChanges', () => {
    it('should clear input field on reset trigger', () => {
      const input = fixture.nativeElement.querySelector('#hp-changed-field');

      input.value = '50';

      fixture.componentRef.setInput('resetTrigger', 1);
      fixture.detectChanges();

      expect(input.value).toBe('');
    });
  });

  describe('isDeleted', () => {
    it('should emit ID when isDeleted is emitted', () => {
      const emitSpy = vi.fn();

      component.isDeleted.subscribe(emitSpy);

      component.isDeleted.emit(5);

      expect(emitSpy).toHaveBeenCalledWith(5);
    });
  });

  describe('applyBulkUpdateStatus', () => {
    it('should set the isBulkUpdate flag to the status when called', () => {
      component.applyBulkUpdateStatus(true);

      expect(component.isBulkUpdate).toBe(true);
    });

    it('should call the updateHp function with a value of 0', () => {
      component.updateHp = vi.fn();
      
      component.applyBulkUpdateStatus(true);

      expect(component.updateHp).toHaveBeenCalledWith('0');
    });

    it('should not call the updateHp function when the status is false', () => {
      component.updateHp = vi.fn();

      component.applyBulkUpdateStatus(false);

      expect(component.updateHp).not.toHaveBeenCalled();
    });
  })
});
