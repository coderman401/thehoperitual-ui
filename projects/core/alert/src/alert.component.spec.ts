import { ComponentFixture, TestBed } from '@angular/core/testing';
import { KinAlert } from './alert.component';
import { By } from '@angular/platform-browser';
import { Component, signal } from '@angular/core';

@Component({
  standalone: true,
  imports: [KinAlert],
  template: `
    <kin-alert 
      [color]="color()" 
      [dismissable]="dismissable()" 
      [duration]="duration()" 
      (dismissed)="onDismiss()">
      Test Alert
    </kin-alert>
  `
})
class TestHostComponent {
  color = signal<any>('success');
  dismissable = signal(true);
  duration = signal(0);
  dismissed = false;

  onDismiss() {
    this.dismissed = true;
  }
}

describe('KinAlert', () => {
  let component: TestHostComponent;
  let fixture: ComponentFixture<TestHostComponent>;
  let alertElement: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHostComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    alertElement = fixture.debugElement.query(By.directive(KinAlert)).nativeElement;
  });

  it('should render the content', () => {
    const content = alertElement.querySelector('.kin-alert-content');
    expect(content?.textContent?.trim()).toBe('Test Alert');
  });

  it('should apply the correct color class', () => {
    expect(alertElement.classList.contains('kin-alert--success')).toBe(true);
    
    component.color.set('error');
    fixture.detectChanges();
    expect(alertElement.classList.contains('kin-alert--error')).toBe(true);
  });

  it('should set the correct ARIA role based on color', () => {
    expect(alertElement.getAttribute('role')).toBe('status');
    
    component.color.set('error');
    fixture.detectChanges();
    expect(alertElement.getAttribute('role')).toBe('alert');
  });

  it('should render a close button when dismissable is true', () => {
    let closeBtn = alertElement.querySelector('.kin-alert-close');
    expect(closeBtn).toBeTruthy();

    component.dismissable.set(false);
    fixture.detectChanges();
    closeBtn = alertElement.querySelector('.kin-alert-close');
    expect(closeBtn).toBeFalsy();
  });

  it('should emit dismissed event when close button is clicked', () => {
    const closeBtn = alertElement.querySelector('.kin-alert-close') as HTMLButtonElement;
    closeBtn.click();
    expect(component.dismissed).toBe(true);
  });
});
