import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FooterComponent } from './ui/footer/footer.component';
import { NavbarComponent } from './ui/navbar/navbar.component';
import { ButtonComponent } from './ui/button/button.component';
import { LoadingSpinnerComponent } from './ui/loading-spinner/loading-spinner.component';

@NgModule({
  imports: [CommonModule, FooterComponent, NavbarComponent,ButtonComponent,LoadingSpinnerComponent], // Import CommonModule for Angular directives
  exports: [FooterComponent, NavbarComponent,ButtonComponent,LoadingSpinnerComponent] // Export so other modules can use them
})
export class SharedModule {}
