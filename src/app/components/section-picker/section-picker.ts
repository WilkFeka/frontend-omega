import { Component, input, model } from '@angular/core';

import { SectionKey } from '../../services/auth';
import { SectionInfo } from '../../models/user.model';


/**
 * Grilla de secciones habilitables. Las secciones que ya llegan por un grupo
 * (`inherited`) se muestran marcadas y bloqueadas, indicando su origen.
 */
@Component({
  selector: 'app-section-picker',
  templateUrl: './section-picker.html',
  styleUrl: './section-picker.scss'
})
export class SectionPicker {

  readonly sections = input<SectionInfo[]>([]);
  readonly inherited = input<SectionKey[]>([]);
  readonly disabled = input(false);
  readonly value = model<SectionKey[]>([]);


  isChecked(key: SectionKey): boolean {
    return this.value().includes(key) || this.inherited().includes(key);
  }


  toggle(key: SectionKey): void {
    if (this.disabled() || this.inherited().includes(key)) {
      return;
    }

    const current = this.value();
    this.value.set(current.includes(key) ? current.filter(item => item !== key) : [...current, key]);
  }
}
