import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListaProductos } from './lista-productos';
import { provideMockStore } from '@ngrx/store/testing';

describe('ListaProductos', () => {
  let component: ListaProductos;
  let fixture: ComponentFixture<ListaProductos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaProductos],
      providers: [
        provideMockStore({
          initialState: {
            products: {
              ids: [],
              entities: {},
              loading: false,
            },
          },
        }),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaProductos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
