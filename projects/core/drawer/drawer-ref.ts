import { ɵKinOverlayRef } from '@thehoperitual/ui/core';

/** Handle to an open drawer. Inject it in the drawer's component, or keep the one `open()` returns. */
export class KinDrawerRef<R = unknown> extends ɵKinOverlayRef<R> {}
