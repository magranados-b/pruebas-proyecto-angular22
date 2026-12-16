import { Service, signal, WritableSignal } from '@angular/core';

@Service()
export class DataService {
  private readonly _sidenavToggle: WritableSignal<boolean> = signal<boolean>(false);

  public get sidenavToggle(): WritableSignal<boolean> {
    return this._sidenavToggle;
  }

  public set sidenavToggle(sidenavToggle: boolean) {
    this._sidenavToggle.set(sidenavToggle);
  }

}
