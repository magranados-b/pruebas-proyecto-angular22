import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Breadcrumb } from './breadcrumb';
import { provideRouter } from '@angular/router';

describe('Breadcrumb', () => {
  let component: Breadcrumb;
  let fixture: ComponentFixture<Breadcrumb>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Breadcrumb],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Breadcrumb);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    window.history.replaceState({}, '', '/');
  });

  function createComponent(path: string): void {
    window.history.pushState({}, '', path);

    fixture = TestBed.createComponent(Breadcrumb);
    component = fixture.componentInstance;

    fixture.detectChanges();
  }

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Breadcrumb navigation', () => {
    it('should display Home breadcrumb', () => {
      createComponent('/home');

      expect(component.items).toEqual([{ label: 'Home' }]);
    });

    it('should display Users breadcrumb', () => {
      createComponent('/Usuarios');

      expect(component.items).toEqual([{ label: 'Users' }]);
    });

    it('should display New user breadcrumb', () => {
      createComponent('/users/new');

      expect(component.items).toEqual([
        { label: 'Usuarios', url: '/users' },
        { label: 'Nuevo usuario' },
      ]);
    });

    it('should display Edit user breadcrumb', () => {
      createComponent('/users/edit/15');

      expect(component.items).toEqual([
        { label: 'Usuarios', url: '/users' },
        { label: 'Editar usuario' },
      ]);
    });

    it('should display User detail breadcrumb', () => {
      createComponent('/users/15');

      expect(component.items).toEqual([
        { label: 'Usuarios', url: '/users' },
        { label: 'Detalle usuario' },
      ]);
    });

    it('should display Products breadcrumb', () => {
      createComponent('/products');

      expect(component.items).toEqual([{ label: 'Productos' }]);
    });

    it('should return an empty array for an unknown route', () => {
      createComponent('/unknown');

      expect(component.items).toEqual([]);
    });
  });
});
