import { Subject, Observable } from 'rxjs';

export class KinDialogRef<R = any> {
  private readonly _afterClosed = new Subject<R | undefined>();

  constructor(private readonly closeFn: (result?: R) => void) {}

  /** Closes the dialog and passes an optional result. */
  close(result?: R): void {
    this.closeFn(result);
    this._afterClosed.next(result);
    this._afterClosed.complete();
  }

  /** Observable that emits when the dialog is closed. */
  afterClosed(): Observable<R | undefined> {
    return this._afterClosed.asObservable();
  }
}
