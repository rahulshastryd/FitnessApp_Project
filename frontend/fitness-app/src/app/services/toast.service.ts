import { inject, Injectable } from '@angular/core';
import { TauiToastService } from '@ngx-tailwind-ui/toast';

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  private toastService = inject(TauiToastService);

  toastStack = this.toastService.toastStack.asReadonly();

  constructor() { }

  toasts: { message: string; duration: number; type: 'success' | 'error' }[] = [];

  showToast(type: "info" | "success" | "warning" | "error",message:string,duration:number) {
    this.toastService.showToast({
      type,
      message: message,
      duration:duration,
    });
  }
}
