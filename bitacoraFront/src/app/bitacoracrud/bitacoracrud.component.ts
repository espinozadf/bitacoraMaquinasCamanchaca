import { HttpClient } from '@angular/common/http';
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../auth.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-bitacoracrud',
  standalone: false,
  templateUrl: './bitacoracrud.component.html',
  styleUrls: ['./bitacoracrud.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BitacoracrudComponent {
  currentBitacoraID: number | null = null;
  idBitacora: number | null = null;
  idBarco: number | null = null;
  pam: string | null = null;
  mot1: string | null = null;
  mot2: string | null = null;
  mot3: string | null = null;
  zarpe: Date | null = null;
  recalada: Date | null = null;
  partidamp: Date | null = null;
  paradamp: Date | null = null;
  navegacion: number | null = null;
  operacion: number | null = null;
  obs: string | null = null;
  modificador: string | null = null;
  iniMP: number | null = null;
  iniCM: number | null = null;
  iniGen1: number | null = null;
  iniGen2: number | null = null;
  iniGen3: number | null = null;
  iniCom1: number | null = null;
  iniCom2: number | null = null;
  iniBom1: number | null = null;
  iniBom2: number | null = null;
  iniRSW: number | null = null;
  finMP: number | null = null;
  finCM: number | null = null;
  finGen1: number | null = null;
  finGen2: number | null = null;
  finGen3: number | null = null;
  finCom1: number | null = null;
  finCom2: number | null = null;
  finBom1: number | null = null;
  finBom2: number | null = null;
  finRSW: number | null = null;
  diffMP: number | null = null;
  diffCM: number | null = null;
  diffGen1: number | null = null;
  diffGen2: number | null = null;
  diffGen3: number | null = null;
  diffCom1: number | null = null;
  diffCom2: number | null = null;
  diffBom1: number | null = null;
  diffBom2: number | null = null;
  diffRSW: number | null = null;
  aceaccMP: number | null = null;
  aceaccCM: number | null = null;
  aceaccGen1: number | null = null;
  aceaccGen2: number | null = null;
  aceaccGen3: number | null = null;
  aceaccCom1: number | null = null;
  aceaccCom2: number | null = null;
  aceaccBom1: number | null = null;
  aceaccBom2: number | null = null;
  aceaccRSW: number | null = null;
  filaccMP: number | null = null;
  filaccCM: number | null = null;
  filaccGen1: number | null = null;
  filaccGen2: number | null = null;
  filaccGen3: number | null = null;
  filaccCom1: number | null = null;
  filaccCom2: number | null = null;
  filaccBom1: number | null = null;
  filaccBom2: number | null = null;
  filaccRSW: number | null = null;
  stockrecAntP: number | null = null;
  stockrecAntAM: number | null = null;
  stockrecAntAH: number | null = null;
  stockrecAntG: number | null = null;
  fechaCarP: Date | null = null;
  fechaCarAM: Date | null = null;
  fechaCarAH: Date | null = null;
  fechaCarG: Date | null = null;
  litrosP: number | null = null;
  litrosAM: number | null = null;
  litrosAH: number | null = null;
  litrosG: number | null = null;
  stockZarP: number | null = null;
  stockZarAM: number | null = null;
  stockZarAH: number | null = null;
  stockZarG: number | null = null;
  stockRecP: number | null = null;
  stockRecAM: number | null = null;
  stockRecAH: number | null = null;
  stockRecG: number | null = null;
  conP: number | null = null;
  conAM: number | null = null;
  conAH: number | null = null;
  conG: number | null = null;
  solP: number | null = null;
  solAM: number | null = null;
  solAH: number | null = null;
  solG: number | null = null;

  rol: string = "";
  activeBitacora: boolean = false;
  previousBitacora = 0;
  isLoading: boolean = false;
  isViewing: boolean = false;
  previousLog: any = null;
  motoristas: string[] = [];
  registros: any[] = [];

  constructor(
    private http: HttpClient, 
    private cdr: ChangeDetectorRef, 
    private fb: FormBuilder,
    private authService: AuthService,
    private changeDetector: ChangeDetectorRef,
    private router: Router,
    private route: ActivatedRoute
  ){}

  ngOnInit(): void
  { 
    document.body.style.cursor = 'wait';
    this.initializeIdBarco();
    if (this.idBarco) {
        this.initializeIdBitacora();
    } else {
        console.warn('BitacoraCrudComponent: idBarco is missing after initialization.');
    }
    this.initializeValues();
    this.fetchMotoristas();
    this.loadRegistros();
    this.contramarcha = this.fb.array([], Validators.required);
    this.motorprincipal = this.fb.array([], Validators.required);
    this.tomafuerza = this.fb.array([], Validators.required);
    const reloadCountKey = 'reloadCount';
    let reloadCount = parseInt(localStorage.getItem(reloadCountKey) || '-1', 10);
    if (reloadCount < 0) {
        reloadCount = 1;
        localStorage.setItem(reloadCountKey, reloadCount.toString());
        setTimeout(() => {
          this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
              this.router.navigate([`/bitacora/${this.idBarco}`]).then(() => {
                  console.log('Navigation completed.');
                  document.body.style.cursor = 'default';
              });
          });
        }, 3000);
    } else if (reloadCount === 1) {
        console.log('Reload skipped, page is already refreshed.');
        document.body.style.cursor = 'default';
    }
    const role = localStorage.getItem('rol');
    this.rol = role ? role : '';
    if (this.idBarco !== null) {
      this.checkActiveRegistroOnInit(String(this.idBarco));
    } else {
        console.warn('idBarco is null, unable to check active registro.');
    }
    this.cdr.markForCheck();
  }

  private initializeValues(): void {
    
    this.stockrecAntP = JSON.parse(localStorage.getItem('stockrecAntP') || 'null');
    this.stockrecAntAM = JSON.parse(localStorage.getItem('stockrecAntAM') || 'null');
    this.stockrecAntAH = JSON.parse(localStorage.getItem('stockrecAntAH') || 'null');
    this.stockrecAntG = JSON.parse(localStorage.getItem('stockrecAntG') || 'null');

    this.iniMP = JSON.parse(localStorage.getItem('iniMP') || 'null');
    this.iniCM = JSON.parse(localStorage.getItem('iniCM') || 'null');
    this.iniGen1 = JSON.parse(localStorage.getItem('iniGen1') || 'null');
    this.iniGen2 = JSON.parse(localStorage.getItem('iniGen2') || 'null');
    this.iniGen3 = JSON.parse(localStorage.getItem('iniGen3') || 'null');
    this.iniCom1 = JSON.parse(localStorage.getItem('iniCom1') || 'null');
    this.iniCom2 = JSON.parse(localStorage.getItem('iniCom2') || 'null');
    this.iniBom1 = JSON.parse(localStorage.getItem('iniBom1') || 'null');
    this.iniBom2 = JSON.parse(localStorage.getItem('iniBom2') || 'null');
    this.iniRSW = JSON.parse(localStorage.getItem('iniRSW') || 'null');

    this.filaccMP = JSON.parse(localStorage.getItem('filaccMP') || 'null');
    this.filaccCM = JSON.parse(localStorage.getItem('filaccCM') || 'null');
    this.filaccGen1 = JSON.parse(localStorage.getItem('filaccGen1') || 'null');
    this.filaccGen2 = JSON.parse(localStorage.getItem('filaccGen2') || 'null');
    this.filaccGen3 = JSON.parse(localStorage.getItem('filaccGen3') || 'null');
    this.filaccCom1 = JSON.parse(localStorage.getItem('filaccCom1') || 'null');
    this.filaccCom2 = JSON.parse(localStorage.getItem('filaccCom2') || 'null');
    this.filaccBom1 = JSON.parse(localStorage.getItem('filaccBom1') || 'null');
    this.filaccBom2 = JSON.parse(localStorage.getItem('filaccBom2') || 'null');
    this.filaccRSW = JSON.parse(localStorage.getItem('filaccRSW') || 'null');

    this.aceaccMP = JSON.parse(localStorage.getItem('aceaccMP') || 'null');
    this.aceaccCM = JSON.parse(localStorage.getItem('aceaccCM') || 'null');
    this.aceaccGen1 = JSON.parse(localStorage.getItem('aceaccGen1') || 'null');
    this.aceaccGen2 = JSON.parse(localStorage.getItem('aceaccGen2') || 'null');
    this.aceaccGen3 = JSON.parse(localStorage.getItem('aceaccGen3') || 'null');
    this.aceaccCom1 = JSON.parse(localStorage.getItem('aceaccCom1') || 'null');
    this.aceaccCom2 = JSON.parse(localStorage.getItem('aceaccCom2') || 'null');
    this.aceaccBom1 = JSON.parse(localStorage.getItem('aceaccBom1') || 'null');
    this.aceaccBom2 = JSON.parse(localStorage.getItem('aceaccBom2') || 'null');
    this.aceaccRSW = JSON.parse(localStorage.getItem('aceaccRSW') || 'null');

    this.stockZarP = this.getStockZar(this.stockrecAntP, this.litrosP);
    this.stockZarAM = this.getStockZar(this.stockrecAntAM, this.litrosAM);
    this.stockZarAH = this.getStockZar(this.stockrecAntAH, this.litrosAH);
    this.stockZarG = this.getStockZar(this.stockrecAntG, this.litrosG);

    localStorage.setItem('stockZarP', JSON.stringify(this.stockZarP));
    localStorage.setItem('stockZarAM', JSON.stringify(this.stockZarAM));
    localStorage.setItem('stockZarAH', JSON.stringify(this.stockZarAH));
    localStorage.setItem('stockZarG', JSON.stringify(this.stockZarG));

    this.conP = this.getConsumption(this.stockZarP, this.stockRecP);
    this.conAM = this.getConsumption(this.stockZarAM, this.stockRecAM);
    this.conAH = this.getConsumption(this.stockZarAH, this.stockRecAH);
    this.conG = this.getConsumption(this.stockZarG, this.stockRecG);

    localStorage.setItem('conP', JSON.stringify(this.conP));
    localStorage.setItem('conAM', JSON.stringify(this.conAM));
    localStorage.setItem('conAH', JSON.stringify(this.conAH));
    localStorage.setItem('conG', JSON.stringify(this.conG));
  }


  private initializeIdBarco(): void {
    const barcoIdFromAuthService = this.authService.getUserBarcoId();
    this.idBarco = barcoIdFromAuthService ? barcoIdFromAuthService : Number(localStorage.getItem('id_barco')) || null;
  }
  private initializeIdBitacora(): void {
    this.fetchNextBitacoraID()
        .then(() => {
            if (this.idBitacora && this.idBarco){
                this.fetchPreviousLog();
            } else {
                console.warn('BitacoraCrudComponent: Either idBitacora or idBarco is missing after fetchNextBitacoraID.');
            }
        })
        .catch((error) => {
            console.error('Error in fetchNextBitacoraID:', error);
        });
  }
  fetchNextBitacoraID(): Promise<void> {
    return new Promise((resolve) => {
        const payload = { id_barco: this.idBarco };
        this.http.post('http://127.0.0.1:8000/api/get-next-bitacora-id', payload).subscribe(
            (data: any) => {
                this.idBitacora = data.id_bitacora;
                this.idBarco = data.id_barco;
                this.currentBitacoraID = data.id_bitacora;
                this.pam = data.nombre;
                localStorage.setItem('id_barco', String(this.idBarco || ''));
                localStorage.setItem('id_bitacora', String(this.currentBitacoraID || ''));
                localStorage.setItem('currentBitacoraID', String(this.currentBitacoraID || ''));
                if (data.id_bitacora !== undefined && data.id_bitacora !== null) {
                  this.previousBitacora = data.id_bitacora - 1;
                }
                localStorage.setItem('previousBitacora', String(this.previousBitacora));
                this.changeDetector.markForCheck();
                resolve();
            },
            (error) => {
                console.error('Error fetching next Bitacora ID:', error);
                if (error.status === 404) {
                    alert('Barco no encontrado.');
                } else if (error.status === 422) {
                    alert('Validación fallida.');
                } else {
                    alert('Un error inesperado ocurrió. Trate nuevamente más tarde.');
                }
                alert('Falla al recuperar el ID.');
                resolve();
            }
        );
    });
  }

  private readonly insumosKeys = [
  { currentKey: 'stockrecAntP', previousKey: 'stockRecP' },
  { currentKey: 'stockrecAntAM', previousKey: 'stockRecAM' },
  { currentKey: 'stockrecAntAH', previousKey: 'stockRecAH' },
  { currentKey: 'stockrecAntG', previousKey: 'stockRecG' }
  ];

  private readonly horometrosKeys = [
    { currentKey: 'iniMP', previousKey: 'finMP' },
    { currentKey: 'iniCM', previousKey: 'finCM' },
    { currentKey: 'iniGen1', previousKey: 'finGen1' },
    { currentKey: 'iniGen2', previousKey: 'finGen2' },
    { currentKey: 'iniGen3', previousKey: 'finGen3' },
    { currentKey: 'iniCom1', previousKey: 'finCom1' },
    { currentKey: 'iniCom2', previousKey: 'finCom2' },
    { currentKey: 'iniBom1', previousKey: 'finBom1' },
    { currentKey: 'iniBom2', previousKey: 'finBom2' },
    { currentKey: 'iniRSW', previousKey: 'finRSW' },
    { currentKey: 'filaccMP', previousKey: 'filaccMP' },
    { currentKey: 'filaccCM', previousKey: 'filaccCM' },
    { currentKey: 'filaccGen1', previousKey: 'filaccGen1' },
    { currentKey: 'filaccGen2', previousKey: 'filaccGen2' },
    { currentKey: 'filaccGen3', previousKey: 'filaccGen3' },
    { currentKey: 'filaccCom1', previousKey: 'filaccCom1' },
    { currentKey: 'filaccCom2', previousKey: 'filaccCom2' },
    { currentKey: 'filaccBom1', previousKey: 'filaccBom1' },
    { currentKey: 'filaccBom2', previousKey: 'filaccBom2' },
    { currentKey: 'filaccRSW', previousKey: 'filaccRSW' },
    { currentKey: 'aceaccMP', previousKey: 'aceaccMP' },
    { currentKey: 'aceaccCM', previousKey: 'aceaccCM' },
    { currentKey: 'aceaccGen1', previousKey: 'aceaccGen1' },
    { currentKey: 'aceaccGen2', previousKey: 'aceaccGen2' },
    { currentKey: 'aceaccGen3', previousKey: 'aceaccGen3' },
    { currentKey: 'aceaccCom1', previousKey: 'aceaccCom1' },
    { currentKey: 'aceaccCom2', previousKey: 'aceaccCom2' },
    { currentKey: 'aceaccBom1', previousKey: 'aceaccBom1' },
    { currentKey: 'aceaccBom2', previousKey: 'aceaccBom2' },
    { currentKey: 'aceaccRSW', previousKey: 'aceaccRSW' }
  ];

  fetchPreviousLog(): void {
    if (this.idBitacora === null || this.idBitacora === undefined) {
      console.warn('idBitacora is null or undefined. Cannot fetch previous log.');
      return;
    }
    const payload = { id_barco: this.idBarco, id_bitacora: this.idBitacora - 1 };
    this.http.post(`/api/get-previous-log/${this.idBarco}/${this.idBitacora - 1}`, payload).subscribe({
      next: (response: any) => {
        if (response.success) {
          const data = response.data;
          this.insumosKeys.forEach((keyMap) => {
            const { currentKey, previousKey } = keyMap;
            localStorage.setItem(currentKey, JSON.stringify(data.insumos[0]?.[previousKey] || 0));
          });
          this.horometrosKeys.forEach((keyMap) => {
            const { currentKey, previousKey } = keyMap;
            localStorage.setItem(currentKey, JSON.stringify(data.horometros[0]?.[previousKey] || 0));
          });
        } else {
          alert(response.message || 'No se encontró bitácora previa.');
        }
      },
      error: (err) => {
        console.error('Error fetching previous log:', err);
      }
    });
  }
  

  zarpeString: string = '';
  recaladaString: string = '';
  partidampString: string = '';
  paradampString: string = '';
  updateZarpeString(): void {
      this.zarpeString = this.zarpe ? this.zarpe.toISOString().slice(0, 16) : '';
  }

  updateRecaladaString(): void {
      this.recaladaString = this.recalada ? this.recalada.toISOString().slice(0, 16) : '';
  }

  updatePartidampString(): void {
    this.partidampString = this.partidamp ? this.partidamp.toISOString().slice(0, 16) : '';
  }

  updateParadampString(): void {
      this.paradampString = this.paradamp ? this.paradamp.toISOString().slice(0, 16) : '';
  }

  saveCalculatedValues(): void {
    if (this.zarpeString && this.recaladaString) {
      const zarpeDate = new Date(this.zarpeString);
      const recaladaDate = new Date(this.recaladaString);

      if (zarpeDate >= recaladaDate) {
          alert('Error: Hora Recalada debe ser posterior a Hora Zarpe.');
          this.zarpeString = this.recaladaString; 
          this.recaladaString = this.zarpeString; 
          localStorage.setItem('zarpe', this.zarpeString);
          localStorage.setItem('recalada', this.recaladaString);
          this.navegacion = 0;
      } else {
          const diffInMs = recaladaDate.getTime() - zarpeDate.getTime();
          this.navegacion = parseFloat((diffInMs / (1000 * 60 * 60)).toFixed(1));
          localStorage.setItem('zarpe', this.zarpeString);
          localStorage.setItem('recalada', this.recaladaString);
          localStorage.setItem('navegacion', JSON.stringify(this.navegacion));
      }
    }
    if (this.partidampString && this.paradampString) {
      const partidampDate = new Date(this.partidampString);
      const paradampDate = new Date(this.paradampString);

      if (partidampDate >= paradampDate) {
          alert('Error: Hora Partida debe ser anterior a Hora Parada.');
          this.partidampString = this.paradampString;
          this.paradampString = this.partidampString; 
          localStorage.setItem('partidamp', this.partidampString);
          localStorage.setItem('paradamp', this.paradampString);
          this.operacion = 0; 
      } else {
          const diffInMs = paradampDate.getTime() - partidampDate.getTime();
          this.operacion = parseFloat((diffInMs / (1000 * 60 * 60)).toFixed(1)); 
          localStorage.setItem('partidamp', this.partidampString);
          localStorage.setItem('paradamp', this.paradampString);
          localStorage.setItem('operacion', JSON.stringify(this.operacion));
      }
    }
    if (this.zarpeString != ""){
      localStorage.setItem('zarpe', JSON.stringify(this.zarpeString));
    }
    localStorage.setItem('obs', JSON.stringify(this.obs));
    localStorage.setItem('recalada', JSON.stringify(this.recaladaString));
    localStorage.setItem('partidamp', JSON.stringify(this.partidampString));
    localStorage.setItem('paradamp', JSON.stringify(this.paradampString));
    if (this.mot1){
      localStorage.setItem('mot1', JSON.stringify(this.mot1));
    }
    localStorage.setItem('mot2', JSON.stringify(this.mot2));
    localStorage.setItem('mot3', JSON.stringify(this.mot3));
    localStorage.setItem('navegacion', JSON.stringify(this.navegacion));
    localStorage.setItem('operacion', JSON.stringify(this.operacion));
  }

  getFromLocalStorage(key: string): string | null {
    return window.localStorage.getItem(key);
  }

  calculateDifference(start: number | null, end: number | null): number | null {
    if (start !== null && end !== null && end >= start) {
        return end - start;
    }
    return null;
  }

  calculateSum(a: number | null, b: number | null): number | null {
    if (a !== null && b !== null) {
        return a + b;
    }
    return null;
  }

  updateDifferences(): void {
    localStorage.setItem('finMP', JSON.stringify(this.finMP));
    localStorage.setItem('finCM', JSON.stringify(this.finCM));
    localStorage.setItem('finGen1', JSON.stringify(this.finGen1));
    localStorage.setItem('finGen2', JSON.stringify(this.finGen2));
    localStorage.setItem('finGen3', JSON.stringify(this.finGen3));
    localStorage.setItem('finCom1', JSON.stringify(this.finCom1));
    localStorage.setItem('finCom2', JSON.stringify(this.finCom2));
    localStorage.setItem('finBom1', JSON.stringify(this.finBom1));
    localStorage.setItem('finBom2', JSON.stringify(this.finBom2));
    localStorage.setItem('finRSW', JSON.stringify(this.finRSW));
    this.diffMP = this.calculateDifference(this.iniMP, this.finMP);
    localStorage.setItem('diffMP', JSON.stringify(this.diffMP));
    this.diffCM = this.calculateDifference(this.iniCM, this.finCM);
    localStorage.setItem('diffCM', JSON.stringify(this.diffCM));
    this.diffGen1 = this.calculateDifference(this.iniGen1, this.finGen1);
    localStorage.setItem('diffGen1', JSON.stringify(this.diffGen1));
    this.diffGen2 = this.calculateDifference(this.iniGen2, this.finGen2);
    localStorage.setItem('diffGen2', JSON.stringify(this.diffGen2));
    this.diffGen3 = this.calculateDifference(this.iniGen3, this.finGen3);
    localStorage.setItem('diffGen3', JSON.stringify(this.diffGen3));
    this.diffCom1 = this.calculateDifference(this.iniCom1, this.finCom1);
    localStorage.setItem('diffCom1', JSON.stringify(this.diffCom1));
    this.diffCom2 = this.calculateDifference(this.iniCom2, this.finCom2);
    localStorage.setItem('diffCom2', JSON.stringify(this.diffCom2));
    this.diffBom1 = this.calculateDifference(this.iniBom1, this.finBom1);
    localStorage.setItem('diffBom1', JSON.stringify(this.diffBom1));
    this.diffBom2 = this.calculateDifference(this.iniBom2, this.finBom2);
    localStorage.setItem('diffBom2', JSON.stringify(this.diffBom2));
    this.diffRSW = this.calculateDifference(this.iniRSW, this.finRSW);
    localStorage.setItem('diffRSW', JSON.stringify(this.diffRSW));
  }

  updateAccs(value: Array<number>): void {
    this.filaccMP = (this.calculateSum(this.diffMP || 0, this.filaccMP || 0) || 0) - (value[0] || 0);
    this.filaccCM = (this.calculateSum(this.diffCM || 0, this.filaccCM || 0) || 0) - (value[1] || 0);
    this.filaccGen1 = (this.calculateSum(this.diffGen1 || 0, this.filaccGen1 || 0) || 0) - (value[2] || 0);
    this.filaccGen2 = (this.calculateSum(this.diffGen2 || 0, this.filaccGen2 || 0) || 0) - (value[3] || 0);
    this.filaccGen3 = (this.calculateSum(this.diffGen3 || 0, this.filaccGen3 || 0) || 0) - (value[4] || 0);
    this.filaccCom1 = (this.calculateSum(this.diffCom1 || 0, this.filaccCom1 || 0) || 0) - (value[5] || 0);
    this.filaccCom2 = (this.calculateSum(this.diffCom2 || 0, this.filaccCom2 || 0) || 0) - (value[6] || 0);
    this.filaccRSW = (this.calculateSum(this.diffRSW || 0, this.filaccRSW || 0) || 0) - (value[7] || 0);
    this.aceaccMP = (this.calculateSum(this.diffMP || 0, this.aceaccMP || 0) || 0) - (value[0] || 0);
    this.aceaccCM = (this.calculateSum(this.diffCM || 0, this.aceaccCM || 0) || 0) - (value[1] || 0);
    this.aceaccGen1 = (this.calculateSum(this.diffGen1 || 0, this.aceaccGen1 || 0) || 0) - (value[2] || 0);
    this.aceaccGen2 = (this.calculateSum(this.diffGen2 || 0, this.aceaccGen2 || 0) || 0) - (value[3] || 0);
    this.aceaccGen3 = (this.calculateSum(this.diffGen3 || 0, this.aceaccGen3 || 0) || 0) - (value[4] || 0);
    this.aceaccCom1 = (this.calculateSum(this.diffCom1 || 0, this.aceaccCom1 || 0) || 0) - (value[5] || 0);
    this.aceaccCom2 = (this.calculateSum(this.diffCom2 || 0, this.aceaccCom2 || 0) || 0) - (value[6] || 0);
    this.aceaccRSW = (this.calculateSum(this.diffRSW || 0, this.aceaccRSW || 0) || 0) - (value[7] || 0);
    localStorage.setItem('filaccMP', JSON.stringify(this.filaccMP));
    localStorage.setItem('filaccCM', JSON.stringify(this.filaccCM));
    localStorage.setItem('filaccGen1', JSON.stringify(this.filaccGen1));
    localStorage.setItem('filaccGen2', JSON.stringify(this.filaccGen2));
    localStorage.setItem('filaccGen3', JSON.stringify(this.filaccGen3));
    localStorage.setItem('filaccCom1', JSON.stringify(this.filaccCom1));
    localStorage.setItem('filaccCom2', JSON.stringify(this.filaccCom2));
    localStorage.setItem('filaccRSW', JSON.stringify(this.filaccRSW));
    localStorage.setItem('aceaccMP', JSON.stringify(this.aceaccMP));
    localStorage.setItem('aceaccCM', JSON.stringify(this.aceaccCM));
    localStorage.setItem('aceaccGen1', JSON.stringify(this.aceaccGen1));
    localStorage.setItem('aceaccGen2', JSON.stringify(this.aceaccGen2));
    localStorage.setItem('aceaccGen3', JSON.stringify(this.aceaccGen3));
    localStorage.setItem('aceaccCom1', JSON.stringify(this.aceaccCom1));
    localStorage.setItem('aceaccCom2', JSON.stringify(this.aceaccCom2));
    localStorage.setItem('aceaccRSW', JSON.stringify(this.aceaccRSW));
  }

  validateNonNegativeInput(value: number | null): number | null {
    if (value !== null && value < 0) {
        return 0;
    }
    return value;
  }

  validateHorometros(): void {
    const horometrosFields: Array<keyof Pick<this, 
        'finMP' | 'finCM' | 'finGen1' | 'finGen2' | 'finGen3' |
        'finCom1' | 'finCom2' | 'finBom1' | 'finBom2' | 'finRSW'>> = [
        'finMP',
        'finCM',
        'finGen1',
        'finGen2',
        'finGen3',
        'finCom1',
        'finCom2',
        'finBom1',
        'finBom2',
        'finRSW'
    ];
    horometrosFields.forEach((field) => {
        const value = this[field]; 
        if (value !== null && value < 0) {
            this[field] = Math.abs(value);
            this[field] = Number(this[field].toString()); 
            console.warn(`${field} cannot be negative. Corrected to: ${this[field]}`);
        }
    });
  }

  handleHorometroChange(): void {
    this.validateHorometros();
    this.validateHorometrosFinIni();
    const diffValues: Array<number> = [
        this.diffMP || 0,
        this.diffCM || 0,
        this.diffGen1 || 0,
        this.diffGen2 || 0,
        this.diffGen3 || 0,
        this.diffCom1 || 0,
        this.diffCom2 || 0,
        this.diffRSW || 0,
        this.diffBom1 || 0,
        this.diffBom2 || 0,
    ];
    this.updateDifferences();
    this.updateAccs(diffValues);
    this.checkThresholds();
  }

  private isValidationRunning: boolean = false;
  validateHorometrosFinIni(): void {
    if (this.isValidationRunning) {
        return; 
    }
    this.isValidationRunning = true; 
    const horometrosPairs: Array<{ ini: keyof Pick<BitacoracrudComponent, 'iniMP' | 'iniCM' | 'iniGen1' | 'iniGen2' | 'iniGen3' |
                                                    'iniCom1' | 'iniCom2' | 'iniBom1' | 'iniBom2' | 'iniRSW'>,
                                    fin: keyof Pick<BitacoracrudComponent, 'finMP' | 'finCM' | 'finGen1' | 'finGen2' | 'finGen3' |
                                                    'finCom1' | 'finCom2' | 'finBom1' | 'finBom2' | 'finRSW'> }> = [
        { ini: 'iniMP', fin: 'finMP' },
        { ini: 'iniCM', fin: 'finCM' },
        { ini: 'iniGen1', fin: 'finGen1' },
        { ini: 'iniGen2', fin: 'finGen2' },
        { ini: 'iniGen3', fin: 'finGen3' },
        { ini: 'iniCom1', fin: 'finCom1' },
        { ini: 'iniCom2', fin: 'finCom2' },
        { ini: 'iniBom1', fin: 'finBom1' },
        { ini: 'iniBom2', fin: 'finBom2' },
        { ini: 'iniRSW', fin: 'finRSW' }
    ];
    horometrosPairs.forEach((pair) => {
        if (this[pair.fin] !== null && this[pair.ini] !== null && this[pair.fin]! < this[pair.ini]!) {
            alert(`Error: ${pair.fin} debe ser mayor que ${pair.ini}.`);
            this[pair.fin] = this[pair.ini];
        }
    });
    this.isValidationRunning = false;
  }

  alertedThresholds: Set<string> = new Set();
  checkThresholds(): void {
    const thresholds: Record<string, { threshold: number; message: string }> = {
      filaccMP: { threshold: 1000, message: 'Se requiere el recambio del filtro del Motor Primario.' },
      aceaccMP: { threshold: 1500, message: 'Se requiere el recambio del aceite del Motor Primario.' },
      filaccCM: { threshold: 1000, message: 'Se requiere el recambio del filtro de la Contra Marcha.' },
      aceaccCM: { threshold: 1500, message: 'Se requiere el recambio del aceite de la Contra Marcha.' },
      filaccGen1: { threshold: 500, message: 'Se requiere el recambio del filtro Gen1.' },
      aceaccGen1: { threshold: 1000, message: 'Se requiere el recambio del aceite Gen1.' },
      filaccGen2: { threshold: 500, message: 'Se requiere el recambio del filtro Gen2.' },
      aceaccGen2: { threshold: 1000, message: 'Se requiere el recambio del aceite Gen2.' },
      filaccGen3: { threshold: 500, message: 'Se requiere el recambio del filtro Gen3.' },
      aceaccGen3: { threshold: 1000, message: 'Se requiere el recambio del aceite Gen3.' },
      filaccCom1: { threshold: 1000, message: 'Se requiere el recambio del filtro del Compresor 1.' },
      aceaccCom1: { threshold: 1000, message: 'Se requiere el recambio del aceite del Compresor 1.' },
      filaccCom2: { threshold: 1000, message: 'Se requiere el recambio del filtro del Compresor 2.' },
      aceaccCom2: { threshold: 1000, message: 'Se requiere el recambio del aceite del Compresor 2.' },
      filaccRSW: { threshold: 1000, message: 'Se requiere el recambio del filtro RSW.' },
      aceaccRSW: { threshold: 1000, message: 'Se requiere el recambio del aceite RSW.' },
    };
  
    Object.entries(thresholds).forEach(([key, { threshold, message }]) => {
        const value = (this as any)[key]; 
        if (value > threshold && !this.alertedThresholds.has(key)) {
            alert(message);
            this.alertedThresholds.add(key); 
            console.warn(`${key} exceeded its threshold: ${value} hours.`);
        }
    });
  }
  
  motorprincipal!: FormArray;
  contramarcha!: FormArray;
  tomafuerza!: FormArray;
  onRowChanged(key: string, formArray: FormArray<FormGroup>): void {
    if (!formArray) {
      console.warn(`${key} FormArray is not initialized.`);
      return;
    }
    this.cdr.markForCheck();
  }

  onRowChangedMP(): void {
    this.onRowChanged('Motor principal', this.motorprincipal);
  }

  onRowChangedCM(): void {
    this.onRowChanged('Contra marcha', this.contramarcha);
  }

  onRowChangedTF(): void {
    this.onRowChanged('Toma fuerza', this.tomafuerza);
  }

  validateNoNeg(): void {
    const fields: Array<keyof Pick<this, 'litrosP' | 'litrosAM' | 'litrosAH' | 'litrosG' | 
                                        'solP' | 'solAM' | 'solAH' | 'solG' | 
                                        'stockRecP' | 'stockRecAM' | 'stockRecAH' | 'stockRecG'>> = [
        'litrosP', 
        'litrosAM', 
        'litrosAH', 
        'litrosG', 
        'solP', 
        'solAM', 
        'solAH', 
        'solG', 
        'stockRecP', 
        'stockRecAM', 
        'stockRecAH', 
        'stockRecG'
    ];
    fields.forEach((field) => {
        const value = this[field];
        if (value !== null && value < 0) {
            this[field] = Math.abs(value);
            console.warn(`${field} cannot be negative. Resetting to 0.`);
        }
    });
  }

  validateStockRec(): void {
    const stockFields: Array<{ rec: keyof Pick<BitacoracrudComponent, 'stockRecP' | 'stockRecAM' | 'stockRecAH' | 'stockRecG'>, 
                               zar: keyof Pick<BitacoracrudComponent, 'stockZarP' | 'stockZarAM' | 'stockZarAH' | 'stockZarG'> }> = [
        { rec: 'stockRecP', zar: 'stockZarP' },
        { rec: 'stockRecAM', zar: 'stockZarAM' },
        { rec: 'stockRecAH', zar: 'stockZarAH' },
        { rec: 'stockRecG', zar: 'stockZarG' }
    ];
    stockFields.forEach((pair) => {
        if (this[pair.rec] !== null && this[pair.zar] !== null && this[pair.rec]! > this[pair.zar]!) {
            alert(`Error: ${pair.rec} no puede ser mayor que ${pair.zar}.`);
            this[pair.rec] = this[pair.zar];
        }
    });
  }

  getConsumption(stockZar: number | null, stockRec: number | null): number {
    const processedStockzar = stockZar ?? 0;
    const processedStockrec = stockRec ?? 0;
    const result = processedStockzar - processedStockrec;
    return result;
  }

  getStockZar(stockrecAnt: number | null, litrosCar: number | null): number {
    const processedStockrecAnt = stockrecAnt ?? 0;
    const processedLitrosCar = litrosCar ?? 0;
    const result = processedStockrecAnt + processedLitrosCar;
    return result;
  }

  onInputChange(): void {
    this.stockZarP = this.getStockZar(this.stockrecAntP, this.litrosP);
    this.conP = this.getConsumption(this.stockZarP, this.stockRecP);
    localStorage.setItem('fechaCarP', JSON.stringify(this.fechaCarP));
    localStorage.setItem('litrosP', JSON.stringify(this.litrosP));
    localStorage.setItem('stockZarP', JSON.stringify(this.stockZarP));
    localStorage.setItem('stockRecP', JSON.stringify(this.stockRecP));
    localStorage.setItem('conP', JSON.stringify(this.conP));
    localStorage.setItem('solP', JSON.stringify(this.solP));
    this.stockZarAM = this.getStockZar(this.stockrecAntAM, this.litrosAM);
    localStorage.setItem('fechaCarAM', JSON.stringify(this.fechaCarAM));
    localStorage.setItem('litrosAM', JSON.stringify(this.litrosAM));
    localStorage.setItem('stockZarAM', JSON.stringify(this.stockZarAM));
    localStorage.setItem('stockRecAM', JSON.stringify(this.stockRecAM));
    localStorage.setItem('conAM', JSON.stringify(this.conAM));
    localStorage.setItem('solAM', JSON.stringify(this.solAM));
    this.stockZarAH = this.getStockZar(this.stockrecAntAH, this.litrosAH);
    localStorage.setItem('fechaCarAH', JSON.stringify(this.fechaCarAH));
    localStorage.setItem('litrosAH', JSON.stringify(this.litrosAH));
    localStorage.setItem('stockZarAH', JSON.stringify(this.stockZarAH));
    localStorage.setItem('stockRecAH', JSON.stringify(this.stockRecAH));
    localStorage.setItem('conAH', JSON.stringify(this.conAH));
    localStorage.setItem('solAH', JSON.stringify(this.solAH));
    this.stockZarG = this.getStockZar(this.stockrecAntG, this.litrosG);
    localStorage.setItem('fechaCarG', JSON.stringify(this.fechaCarG));
    localStorage.setItem('litrosG', JSON.stringify(this.litrosG));
    localStorage.setItem('stockZarG', JSON.stringify(this.stockZarG));
    localStorage.setItem('stockRecG', JSON.stringify(this.stockRecG));
    localStorage.setItem('conG', JSON.stringify(this.conG));
    localStorage.setItem('solG', JSON.stringify(this.solG));    
  }

  handleInsumoChange(): void {
    this.validateNoNeg();
    this.validateStockRec();
    this.onInputChange();
  }

  fetchMotoristas(): void {
    this.http.get<{ success: boolean; data: string[] }>('/api/motoristas').subscribe(
        (response) => {
            this.motoristas = response.data;
        },
        (error) => {
            console.error('Failed to fetch motoristas:', error);
        }
    );
  }

  resetFieldToZero(fieldName: string): void {
    (this as any)[fieldName] = 0; 
    localStorage.setItem(fieldName, JSON.stringify(0));
  }
  
  onGuardar(isFinalize: boolean): void {
    console.log(`${isFinalize ? 'Guardar y Finalizar' : 'Guardar'} clicked: Validating required fields...`);
    if (this.isViewing = true && this.rol == "Admin" && isFinalize == false){
      alert('Error: Luego de VER solo puede GUARDAR Y FINALIZAR para registrar los cambios en la base de datos.');
      return;
    }
    if (JSON.parse(localStorage.getItem('activeBitacora') || 'false')) {
      alert('Error: Debe GUARDAR Y FINALIZAR la bitácora activa antes de guardar una nueva. Para modificar la bitacora activa presione el botón VER en la tabla final al lado de la bitácora, llene los campos faltantes y luego presione GUARDAR Y FINALIZAR.');
      console.error('Cannot proceed: Active bitácora must be finalized first.');
      return;
    }

    if (isFinalize) {
      let recalada = localStorage.getItem('recalada') || '';
      let paradamp = localStorage.getItem('paradamp') || '';
    
      console.log('isFinalize:', isFinalize);
      console.log('recalada:', recalada);
      console.log('paradamp:', paradamp);
    
      recalada = recalada.replace(/"/g, '');
      paradamp = paradamp.replace(/"/g, '');
    
      console.log('Sanitized recalada:', recalada);
      console.log('Sanitized paradamp:', paradamp);
    
      if (recalada.trim() === '') {
        alert('Error: El campo "Recalada" debe tener un valor válido antes de GUARDAR Y FINALIZAR. Vuelva a procesar la bitácora.');
        console.error('Validation failed: recalada is empty.');
        return;
      }
    
      if (paradamp.trim() === '') {
        alert('Error: El campo "Parada Motor Principal" debe tener un valor válido antes de GUARDAR Y FINALIZAR. Vuelva a procesar la bitácora.');
        console.error('Validation failed: paradamp is empty.');
        return;
      }
    }
    
      

    const requiredFields = ['id_barco', 'mot1', 'zarpe'];
    const missingFields = requiredFields.filter(field => {
        const value = localStorage.getItem(field);
        return !value || value.trim() === '' || value === 'null';
    });

    if (missingFields.length > 0) {
        alert('Error: Antes de guardar, debe agregar al menos Hora Zarpe y Motorista 1.');
        console.error('Validation failed: Missing required fields.', missingFields);
        return;
    }

    const defaultOpmpRowTemplate = {
      id_opmp: 0,
      id_bitacora: JSON.parse(localStorage.getItem('id_bitacora') || 'null'),
      id_barco: JSON.parse(localStorage.getItem('id_barco') || 'null'),
      rpm: null,
      pace: null,
      tace: null,
      ppac: null,
      tagu: null,
      pcom: null,
      fechahora: "1970-01-01T00:00"
    };

    const defaultOpcmRowTemplate = {
      id_opcm: 0,
      id_bitacora: JSON.parse(localStorage.getItem('id_bitacora') || 'null'),
      id_barco: JSON.parse(localStorage.getItem('id_barco') || 'null'),
      pace: null,
      pser: null,
      pemb: null,
      tace: null,
      plub: null,
      pair: null,
      fechahora: "1970-01-01T00:00"
    };

    const defaultOptfRowTemplate = {
      id_optf: 0,
      id_bitacora: JSON.parse(localStorage.getItem('id_bitacora') || 'null'),
      id_barco: JSON.parse(localStorage.getItem('id_barco') || 'null'),
      pace: null,
      pser: null,
      pemb: null,
      tace: null,
      plub: null,
      pair: null,
      fechahora: "1970-01-01T00:00"
    };

    if (!localStorage.getItem('opmp_rows')) {
      localStorage.setItem('opmp_rows', JSON.stringify([defaultOpmpRowTemplate]));
    }

    if (!localStorage.getItem('opcm_rows')) {
      localStorage.setItem('opcm_rows', JSON.stringify([defaultOpcmRowTemplate]));
    }

    if (!localStorage.getItem('optf_rows')) {
      localStorage.setItem('optf_rows', JSON.stringify([defaultOptfRowTemplate]));
    }

    const opmpRows = JSON.parse(localStorage.getItem('opmp_rows') || '[]').map((row: any) => {
        return Object.fromEntries(Object.entries(row).map(([key, value]) => [key.replace(/\"/g, ''), value]));
    });

    const opcmRows = JSON.parse(localStorage.getItem('opcm_rows') || '[]').map((row: any) => {
      return Object.fromEntries(Object.entries(row).map(([key, value]) => [key.replace(/\"/g, ''), value]));
    });

    const optfRows = JSON.parse(localStorage.getItem('optf_rows') || '[]').map((row: any) => {
        return Object.fromEntries(Object.entries(row).map(([key, value]) => [key.replace(/\"/g, ''), value]));
    });

    const allFechahorasFilled = [...opmpRows, ...opcmRows, ...optfRows].every(
      row => row.fechahora || !isNaN(Date.parse(row.fechahora))
    );
    if (!allFechahorasFilled) {
        alert('Error: Antes de guardar, cada fila de los controles de operación debe tener una Fecha y Hora válida.');
        console.error('Validation failed: Missing or invalid fechahora field in one or more rows.');
        return;
    }

    if (isFinalize) {
      if (opmpRows.length < 3 || opcmRows.length < 3 || optfRows.length < 3) {
          alert('Error: Para guardar y finalizar, debe haber al menos 3 filas en cada uno de los controles de operación.');
          console.error('Validation failed: Not enough rows in one or more operation controls.');
          return;
      }
    }

    this.activeBitacora = !isFinalize;
    localStorage.setItem('activeBitacora', JSON.stringify(this.activeBitacora));

    const defaultInsumos = ['litrosP', 'litrosAM', 'litrosAH', 'litrosG', 'stockRecP', 'stockRecAM', 'stockRecAH', 'stockRecG', 'solP', 'solAM', 'solAH', 'solG'];
    defaultInsumos.forEach(key => {
        if (!localStorage.getItem(key)) {
            localStorage.setItem(key, JSON.stringify(null)); 
        }
    });

    const defaultHorometros = ['finMP', 'finCM', 'finGen1', 'finGen2', 'finGen3', 'finCom1', 'finCom2', 'finBom1', 'finBom2', 'finRSW', 'diffMP', 'diffCM', 'diffGen1', 'diffGen2', 'diffGen3', 'diffCom1', 'diffCom2', 'diffBom1', 'diffBom2', 'diffRSW'];
    defaultHorometros.forEach(key => {
        if (!localStorage.getItem(key)) {
            localStorage.setItem(key, JSON.stringify(null));
        }
    });

    const sanitizedPayload = Object.fromEntries(
        Object.keys(localStorage).map(key => {
            let value = localStorage.getItem(key);
            if (value === "null" || value === null) {
                return [key, null];
            }
            if (!isNaN(Number(value)) && value !== '') {
                return [key, Number(value)];
            }
            return [key, value]; 
        })
    );
    this.navegacion = localStorage.getItem('navegacion') !== null ? Number(localStorage.getItem('navegacion')) : null;
    this.operacion = localStorage.getItem('operacion') !== null ? Number(localStorage.getItem('operacion')) : null;
    Object.assign(sanitizedPayload, {
        opmpRows,
        opcmRows,
        optfRows,
        active: this.activeBitacora,
        mot1: sanitizedPayload.mot1?.replace(/\"/g, "") || null,
        mot2: sanitizedPayload.mot2?.replace(/\"/g, "") || null,
        mot3: sanitizedPayload.mot3?.replace(/\"/g, "") || null,
        obs: sanitizedPayload.obs?.replace(/\"/g, "") || null,
        zarpe: sanitizedPayload.zarpe?.replace(/\"/g, "") || null,
        recalada: sanitizedPayload.recalada?.replace(/\"/g, "") || null,
        paradamp: sanitizedPayload.paradamp?.replace(/\"/g, "") || null,
        partidamp: sanitizedPayload.partidamp?.replace(/\"/g, "") || null,
        //navegacion: sanitizedPayload.navegacion?.replace(/\"/g, "") || null,
        //operacion: sanitizedPayload.operacion?.replace(/\"/g, "") || null,
        modificador: localStorage.getItem('email') || null,
        fechaCarP: sanitizedPayload.fechaCarP ? sanitizedPayload.fechaCarP.replace(/\"/g, "") : "1970-01-01T00:00",
        fechaCarAM: sanitizedPayload.fechaCarAM ? sanitizedPayload.fechaCarAM.replace(/\"/g, "") : "1970-01-01T00:00",
        fechaCarAH: sanitizedPayload.fechaCarAH ? sanitizedPayload.fechaCarAH.replace(/\"/g, "") : "1970-01-01T00:00",
        fechaCarG: sanitizedPayload.fechaCarG ? sanitizedPayload.fechaCarG.replace(/\"/g, "") : "1970-01-01T00:00"
    });

    console.log('Payload being sent:', sanitizedPayload);
    this.http.post('/api/savePartial', sanitizedPayload).subscribe(
        response => {
            console.log(`${isFinalize ? 'Data finalized' : 'Partial data saved'}:`, response);
            alert(`${isFinalize ? 'Bitácora finalizada.' : 'Guardado parcial logrado.'}`);
            if (isFinalize) {
                this.activeBitacora = false;
                this.isViewing = false;
                localStorage.setItem('activeBitacora', JSON.stringify(false));
            }
            localStorage.setItem('previousBitacora', JSON.stringify(JSON.parse(localStorage.getItem('id_bitacora') || 'null')));
            this.clearLocalStorageExcept();
            this.ngOnInit();
        },
        error => {
            console.error(`Error ${isFinalize ? 'finalizing' : 'saving'} data:`, error);
            alert(`Falla al ${isFinalize ? 'Guardar y Finalizar.' : 'Guardar parcial.'}`);
        }
    );
  }

  clearLocalStorageExcept(): void {
    const keysToKeep = ['email', 'rol', 'id_barco', 'activeBitacora', 'previousBitacora'];
    const savedValues: { [key: string]: string | null } = {};
    keysToKeep.forEach(key => {
        savedValues[key] = localStorage.getItem(key || 'null');
    });
    localStorage.clear();
    Object.entries(savedValues).forEach(([key, value]) => {
        if (value !== null) {
            localStorage.setItem(key, value);
        }
    });
    console.log('Local storage cleared, keeping only:', keysToKeep);
  }

  loadRegistros(): void {
    const id_barco = localStorage.getItem('id_barco');
    if (id_barco) {
        this.http.get(`/api/bitacoras/${id_barco}`).subscribe(
            (response: any) => {
                this.registros = response;
            },
            (error) => {
                console.error('Error fetching registros:', error);
            }
        );
    } else {
        console.warn('id_barco not found in local storage.');
    }
  }

  checkActiveRegistroOnInit(id_barco: string): void {
    this.http.get(`/api/bitacoras/${id_barco}`).subscribe(
        (response: any) => {
            const activeRegistros = response.filter((registro: any) => registro.active === 1);
            const lastActiveRegistro = activeRegistros.pop();
            if (lastActiveRegistro) {
                localStorage.setItem('activeBitacora', JSON.stringify(true));
                localStorage.setItem('previousBitacora', JSON.stringify(lastActiveRegistro.id_bitacora));
            } else {
                localStorage.setItem('activeBitacora', JSON.stringify(false));
                console.warn('No active bitacora found for the given barco ID.');
            }
        },
        (error) => {
            console.error('Error fetching active registro:', error);
        }
    );
  }

  filterInput(event: KeyboardEvent): void {
    const allowedKeys = ['Backspace', 'ArrowLeft', 'ArrowRight', 'Tab'];
    const numberRegex = /^[0-9]$/; 
  
    const key = event.key;
  
    if (!numberRegex.test(key) && !allowedKeys.includes(key)) {
      event.preventDefault();
    }
  }

  canVer(registro: any): boolean {
    const userRole = localStorage.getItem('rol');
    const previousBitacoraID = JSON.parse(localStorage.getItem('previousBitacora') || 'null');

    if (userRole === 'Admin') {
        return true;
    } else if (userRole === 'Motorista') {
        return registro.id_bitacora === previousBitacoraID && registro.active == 1;
    }
    return false;
  }

  currentPage: number = 1;
  itemsPerPage: number = 10;

  getPaginatedRegistros(): Array<any> {
    const totalItems = this.registros.length;
    const totalPages = Math.ceil(totalItems / this.itemsPerPage);
    const reversedCurrentPage = totalPages - this.currentPage + 1;

    const startIndex = (reversedCurrentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;

    return this.registros.slice(startIndex, endIndex).reverse();
  }

  nextPage(): void {
    const totalPages = Math.ceil(this.registros.length / this.itemsPerPage);
    if (this.currentPage < totalPages) {
        this.currentPage++;
    }
  }

  previousPage(): void {
      if (this.currentPage > 1) {
          this.currentPage--;
      }
  }

  canLiberar(registro: any): boolean {
    const userRole = localStorage.getItem('rol');
    const previousBitacoraID = JSON.parse(localStorage.getItem('previousBitacora') || 'null');
    return (userRole === 'Admin' && registro.id_bitacora === previousBitacoraID);
  }

  liberateBitacora(id_bitacora: number): void {
    console.log(`Liberating bitacora: ${id_bitacora}`);
    const id_barco = JSON.parse(localStorage.getItem('id_barco') || 'null');
    if (!id_barco) {
      console.log('El ID del barco no se encontró en localStorage.');
      return;
    }
    this.http.post(`/api/liberate-bitacora/${id_barco}/${id_bitacora}`, {}).subscribe(
      (response: any) => {
          if (response.success) {
              localStorage.setItem('activeBitacora', JSON.stringify(true));
              alert(`La bitácora ${id_bitacora} ha sido liberada con éxito.`);
          } else {
              alert(`Error: ${response.message}`);
          }
      },
      (error) => {
          console.error('Error liberating bitácora:', error);
          alert('Ocurrió un error al liberar la bitácora.');
      }
    );
  }

  loadForm(id_bitacora: number): void {
    this.isViewing = true;
    const id_barco = localStorage.getItem('id_barco');
    this.currentBitacoraID = id_bitacora;
    localStorage.setItem('currentBitacoraID', JSON.stringify(this.currentBitacoraID));
    this.http.get(`/api/get-registro/${id_barco}/${id_bitacora}`).subscribe({
        next: (response: any) => {
            if (response.success) {
                const registroData = response.data;
                this.populateFormWithRegistroData(registroData);
            } else {
                alert(response.message || 'Error al cargar los registros.');
            }
        },
        error: (err) => {
            console.error('Error loading registro data:', err);
        }
    });
  }

  populateFormWithRegistroData(registroData: any): void {
    alert('Bitacora previa recuperada.')
    const keysToKeep = ['email', 'rol', 'id_bitacora', 'activeBitacora', 'previousBitacora'];
    localStorage.setItem('activeBitacora', JSON.stringify(false));
    const savedValues: { [key: string]: string | null } = {};
    keysToKeep.forEach((key) => {
        savedValues[key] = localStorage.getItem(key);
    });
    localStorage.clear();
    Object.entries(savedValues).forEach(([key, value]) => {
        if (value !== null) {
            localStorage.setItem(key, value);
        }
    });
    const registro = registroData.registro;
    Object.keys(registro).forEach((key) => {
        let value = registro[key];
        if (value === '1970-01-01 00:00:00') {
            value = null;
        } else if (key === 'zarpe' && value) {
            value = value.replace(' ', 'T').slice(0, 16);
            this.zarpeString = value;
        } else if (key === 'recalada' && value) {
            value = value.replace(' ', 'T').slice(0, 16);
            this.recaladaString = value;
        } else if (key === 'partidamp' && value) {
            value = value.replace(' ', 'T').slice(0, 16);
            this.partidampString = value;
        } else if (key === 'paradamp' && value) {
            value = value.replace(' ', 'T').slice(0, 16);
            this.paradampString = value;
        }
        localStorage.setItem(key, JSON.stringify(value));
        (this as any)[key] = value !== undefined && value !== null ? value : null;
    });

    const insumos = registroData.insumos[0]; 
    Object.keys(insumos).forEach((key) => {
      let value = insumos[key];
      if (value === '1970-01-01 00:00:00') {
          value = null;
      } else if (key.startsWith('fechaCar') && value) {
          value = value.replace(' ', 'T').slice(0, 16);
      }
      localStorage.setItem(key, JSON.stringify(value));
      (this as any)[key] = value !== undefined && value !== null ? value : null;
    });

    const horometros = registroData.horometros[0];
    Object.keys(horometros).forEach((key) => {
        const value = horometros[key]; 
        localStorage.setItem(key, JSON.stringify(value)); 
        (this as any)[key] = value !== undefined && value !== null ? value : null; 
    });

    const opmpRows = registroData.opmpRows;
    if (Array.isArray(opmpRows)) {
      opmpRows.forEach((row: any) => {
        if (row.fechahora && row.fechahora !== '1970-01-01 00:00:00') {
          const formRow = this.fb.group({
              id_opmp: [row.id_opmp],
              id_bitacora: [row.id_bitacora],
              id_barco: [row.id_barco],
              rpm: [row.rpm],
              pace: [row.pace],
              tace: [row.tace],
              ppac: [row.ppac],
              tagu: [row.tagu],
              pcom: [row.pcom],
              fechahora: [row.fechahora ? row.fechahora.replace(' ', 'T').slice(0, 16) : null]
          });
          this.motorprincipal.push(formRow);
        }
      });
      localStorage.setItem('opmp_rows', JSON.stringify(this.motorprincipal.value));
    }

    const opcmRows = registroData.opcmRows;
    if (Array.isArray(opcmRows)) {
      opcmRows.forEach((row: any) => {
        if (row.fechahora && row.fechahora !== '1970-01-01 00:00:00') {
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
              fechahora: [row.fechahora ? row.fechahora.replace(' ', 'T').slice(0, 16) : null]
          });
          this.contramarcha.push(formRow);
        }
      });
      localStorage.setItem('opcm_rows', JSON.stringify(this.contramarcha.value));
    }

    const optfRows = registroData.optfRows;
    if (Array.isArray(optfRows)) {
      optfRows.forEach((row: any) => {
        if (row.fechahora && row.fechahora !== '1970-01-01 00:00:00') {
          const formRow = this.fb.group({
              id_optf: [row.id_optf],
              id_bitacora: [row.id_bitacora],
              id_barco: [row.id_barco],
              pace: [row.pace],
              pser: [row.pser],
              pemb: [row.pemb],
              tace: [row.tace],
              plub: [row.plub],
              pair: [row.pair],
              fechahora: [row.fechahora ? row.fechahora.replace(' ', 'T').slice(0, 16) : null]
          });
          this.tomafuerza.push(formRow);
        }
      });
      localStorage.setItem('optf_rows', JSON.stringify(this.tomafuerza.value));
    }

    this.cdr.markForCheck();
    console.log('Local storage and component properties updated with all variables.');
  }



}


