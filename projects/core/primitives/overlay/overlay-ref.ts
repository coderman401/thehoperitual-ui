import { Subject, Observable } from 'rxjs';

export class KinOverlayRef<R = any> {
  private readonly _afterClosed = new Subject<R | undefined>();
  private closeFn?: (result?: R) => void;
  
  constructor(closeFn?: (result?: R) => void) {
    if (closeFn) {
      this.closeFn = closeFn;
    }
  }

  /** @internal */
  _setCloseFn(fn: (result?: R) => void) {
    this.closeFn = fn;
  }

  close(result?: R): void {
    this._afterClosed.next(result);
    this._afterClosed.complete();
    if (this.closeFn) {
      this.closeFn(result);
    }
  }

  afterClosed(): Observable<R | undefined> {
    return this._afterClosed.asObservable();
  }
}
