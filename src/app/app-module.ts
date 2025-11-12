import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Header } from './components/header/header';
import { DepartamentosComponent } from './components/departamentos-component/departamentos-component';
import { provideHttpClient } from '@angular/common/http';
import { DepartamentosService } from './services/departamentos.service';
import { CreateComponent } from './components/create-component/create-component';
import { FormsModule } from '@angular/forms';
import { DetailsComponent } from './components/details-component/details-component';
import { EditComponent } from './components/edit-component/edit-component';

@NgModule({
  declarations: [
    App,
    Header,
    DepartamentosComponent,
    CreateComponent,
    DetailsComponent,
    EditComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    DepartamentosService
  ],
  bootstrap: [App]
})
export class AppModule { }
