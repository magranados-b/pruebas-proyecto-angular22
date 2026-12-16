import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListaUsuarios } from './lista-usuarios';
import { provideRouter } from '@angular/router';

describe('ListaUsuarios', () => {
  let component: ListaUsuarios;
  let fixture: ComponentFixture<ListaUsuarios>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaUsuarios],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaUsuarios);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
