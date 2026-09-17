import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { KinToastService } from './toast.service';
import { OverlayContainer } from '@angular/cdk/overlay';

describe('KinToastService', () => {
  let service: KinToastService;
  let overlayContainer: OverlayContainer;
  let overlayContainerElement: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [KinToastService]
    });
    service = TestBed.inject(KinToastService);
    overlayContainer = TestBed.inject(OverlayContainer);
    overlayContainerElement = overlayContainer.getContainerElement();
  });

  afterEach(() => {
    overlayContainer.ngOnDestroy();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should create an overlay and attach container when showing a toast', () => {
    service.show('Test Message');
    
    // CDK overlay should be present
    const toastContainer = overlayContainerElement.querySelector('kin-toast-container');
    expect(toastContainer).toBeTruthy();
    
    // And inside it, an alert should be rendered
    const alert = overlayContainerElement.querySelector('kin-alert');
    expect(alert).toBeTruthy();
    expect(alert?.textContent).toContain('Test Message');
  });

  it('should remove toast when ref is dismissed', fakeAsync(() => {
    const ref = service.show('Test Dismiss');
    ref.dismiss();
    
    // Removing has a timeout of 300ms in the container component,
    // so we check after the timeout
    tick(350);
    const alert = overlayContainerElement.querySelector('kin-alert');
    expect(alert).toBeFalsy();
  }));
});
