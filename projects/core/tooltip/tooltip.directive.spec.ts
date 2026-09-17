import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { KinTooltipDirective } from './tooltip.directive';
import { OverlayContainer } from '@angular/cdk/overlay';
import { By } from '@angular/platform-browser';
import { vi } from 'vitest';

@Component({
  standalone: true,
  imports: [KinTooltipDirective],
  template: `
    <button kinTooltip="Test tooltip" [position]="position()" [size]="size()" [showDelay]="showDelay()" [hideDelay]="hideDelay()" [tooltipEvent]="tooltipEvent()">Hover me</button>
  `
})
class TestComponent {
  position = signal<any>('top');
  size = signal<any>('md');
  showDelay = signal(0);
  hideDelay = signal(0);
  tooltipEvent = signal<any>('both');
}

describe('KinTooltipDirective', () => {
  let fixture: ComponentFixture<TestComponent>;
  let component: TestComponent;
  let button: HTMLElement;
  let overlayContainer: OverlayContainer;
  let overlayContainerElement: HTMLElement;

  beforeEach(() => {
    vi.useFakeTimers();
    TestBed.configureTestingModule({
      imports: [TestComponent]
    });
    
    overlayContainer = TestBed.inject(OverlayContainer);
    overlayContainerElement = overlayContainer.getContainerElement();
    
    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    button = fixture.debugElement.query(By.css('button')).nativeElement;
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.runOnlyPendingTimers();
    vi.useRealTimers();
    overlayContainer.ngOnDestroy();
  });

  it('should create an overlay on mouseenter', async () => {
    button.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();
    vi.advanceTimersByTime(10);
    
    const tooltipPanel = overlayContainerElement.querySelector('.kin-tooltip');
    expect(tooltipPanel).toBeTruthy();
    expect(tooltipPanel?.textContent?.trim()).toBe('Test tooltip');
  });

  it('should remove overlay on mouseleave', async () => {
    button.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();
    vi.advanceTimersByTime(10);
    
    button.dispatchEvent(new MouseEvent('mouseleave'));
    fixture.detectChanges();
    vi.advanceTimersByTime(200); // Wait for hide timeout and animation
    
    const tooltipPanel = overlayContainerElement.querySelector('.kin-tooltip');
    expect(tooltipPanel).toBeFalsy();
  });

  it('should respect showDelay', async () => {
    component.showDelay.set(1000);
    fixture.detectChanges();
    
    button.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();
    
    vi.advanceTimersByTime(500);
    expect(overlayContainerElement.querySelector('.kin-tooltip')).toBeFalsy();
    
    vi.advanceTimersByTime(600);
    expect(overlayContainerElement.querySelector('.kin-tooltip')).toBeTruthy();
  });
});
