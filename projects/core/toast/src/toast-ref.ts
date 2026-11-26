import { Subject } from 'rxjs';

export class KinToastRef {
  private _afterDismissed = new Subject<void>();
  afterDismissed$ = this._afterDismissed.asObservable();
  
  constructor(public readonly id: string) {}

  /** Closes the toast */
  dismiss(): void {
    this._afterDismissed.next();
    this._afterDismissed.complete();
  }
}
