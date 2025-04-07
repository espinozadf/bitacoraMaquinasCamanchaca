import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BitacoracrudComponent } from './bitacoracrud/bitacoracrud.component';
import { OpmpComponent } from './opmp/opmp.component';
import { OpcmComponent } from './opcm/opcm.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { OptfComponent } from './optf/optf.component';

@NgModule({
  declarations: [
    AppComponent,
    BitacoracrudComponent,
    OpmpComponent,
    OpcmComponent,
    OptfComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [
    provideHttpClient(withFetch()),
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
