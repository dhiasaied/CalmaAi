import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { NavigationComponent } from './navigation.component';

describe('NavigationComponent', () => {
  let component: NavigationComponent;
  let fixture: ComponentFixture<NavigationComponent>;
  let mockRouter: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    mockRouter = jasmine.createSpyObj('Router', ['navigate'], {
      url: '/dashboard'
    });

    await TestBed.configureTestingModule({
      declarations: [NavigationComponent],
      providers: [
        { provide: Router, useValue: mockRouter }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(NavigationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should navigate to route', () => {
    component.navigateTo('/journal');
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/journal']);
  });

  it('should return true for active route', () => {
    mockRouter.url = '/dashboard';
    expect(component.isActive('/dashboard')).toBe(true);
  });

  it('should return true for route with subpath', () => {
    mockRouter.url = '/dashboard/stats';
    expect(component.isActive('/dashboard')).toBe(true);
  });

  it('should return false for inactive route', () => {
    mockRouter.url = '/dashboard';
    expect(component.isActive('/journal')).toBe(false);
  });
});

