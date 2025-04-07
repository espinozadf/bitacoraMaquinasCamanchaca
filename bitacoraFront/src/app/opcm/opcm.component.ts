import { HttpClient } from '@angular/common/http';
import { Component, Input, EventEmitter, Output } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-opcm',
  standalone: false,
  templateUrl: './opcm.component.html',
  styleUrls: ['./opcm.component.scss']
})
export class OpcmComponent {
  @Input() rows!: FormArray<FormGroup>;
  @Input() bitacoraID!: number;
  @Input() barcoID!: number; // New Input property for id_barco
  private currentID = 1;
  isLoading = false;

  @Output() rowChanged = new EventEmitter<void>(); // Notify parent on row changes

  constructor(private fb: FormBuilder, private http: HttpClient) {}

  updateLocalStorage(): void {
    const rowsToSave = this.rows.value.map((row: any) => ({
        ...row,
        id_bitacora: this.bitacoraID,
        id_barco: this.barcoID, 
        fechahora: row.fechahora ? row.fechahora : null
    }));
    localStorage.setItem('opcm_rows', JSON.stringify(rowsToSave));
  }

  addRow(): void {
    const allValid = this.rows.controls.every(row => {
        const values = row.value;
        const hasValidFechahora = values.fechahora && !isNaN(Date.parse(values.fechahora));
        const hasOtherFields = Object.keys(values).some(key => key !== 'fechahora' && values[key] !== null);
        return hasValidFechahora && hasOtherFields;
    });

    if (!allValid) {
        alert('Error: Cada fila debe tener al menos un campo completado y una Fecha y Hora válida antes de agregar una nueva fila.');
        return;
    }

    const getNextId = (): number => {
        if (this.rows && this.rows.length > 0) {
            const maxId = Math.max(...this.rows.value.map((row: any) => row.id_opcm || 0));
            return maxId + 1;
        }
        return 1; 
    };

    const row = this.fb.group({
        id_opcm: [getNextId()], 
        id_bitacora: [this.bitacoraID],
        id_barco: [this.barcoID], 
        pace: [null, [Validators.required, Validators.min(0)]],
        pser: [null, [Validators.required, Validators.min(0)]],
        pemb: [null, [Validators.required, Validators.min(0)]],
        tace: [null, [Validators.required, Validators.min(0)]],
        plub: [null, [Validators.required, Validators.min(0)]],
        pair: [null, [Validators.required, Validators.min(0)]],
        fechahora: [null, [Validators.required]]
    });

    this.rows.push(row); 
    this.updateLocalStorage();
    this.rowChanged.emit();
  }

  removeRow(index: number): void {
    if (index >= 0 && index < this.rows.length) {
        this.rows.removeAt(index);
        this.updateLocalStorage();
        this.rowChanged.emit();
    } else {
        console.error('Invalid index for row removal:', index);
    }
  }

  restoreRowsFromLocalStorage(): void {
    const storedRows = localStorage.getItem('opcm_rows');
    if (storedRows) {
        const parsedRows = JSON.parse(storedRows);
        parsedRows.forEach((row: any) => {
            const formRow = this.fb.group({
                id_opcm: [row.id_opcm],
                id_bitacora: [row.id_bitacora],
                id_barco: [row.id_barco], 
                pace: [row.pace],
                pser: [row.pser],
                pemb: [row.pemb],
                tace: [row.tace],
                plub: [row.plub],
                pair: [row.pair],
                fechahora: [row.fechahora]
            });
            this.rows.push(formRow);
        });
    }
  }

  validatePositiveInput(fieldName: string): void {
    const control = this.rows.controls.find(row => row.get(fieldName));
    if (control && control.get(fieldName)?.value < 0) {
        control.patchValue({ [fieldName]: Math.abs(control.get(fieldName)?.value) });
    }
    this.updateLocalStorage();
  }

  filterInput(event: KeyboardEvent): void {
    const allowedKeys = ['Backspace', 'ArrowLeft', 'ArrowRight', 'Tab'];
    const numberRegex = /^[0-9]$/; 
  
    const key = event.key;
  
    if (!numberRegex.test(key) && !allowedKeys.includes(key)) {
      event.preventDefault();
    }
  }

}
