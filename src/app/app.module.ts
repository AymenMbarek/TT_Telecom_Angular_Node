import {NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';
import {HttpClientModule} from '@angular/common/http'; // استيراد HttpClientModule
import {AppRoutingModule} from './app-routing.module';
import {AppComponent} from './app.component';
import {AcceuiComponent} from './acceui/acceui.component'; // "Acceui" كاسم للمكون
import {CompteComponent} from './compte/compte.component';
import {OffreComponent} from './offre/offre.component';
import {FactureComponent} from './facture/facture.component';
import {InternetComponent} from './internet/internet.component'; // استيراد المكون Internet
import {LoginComponent} from './login/login.component';

import {FormsModule, ReactiveFormsModule} from '@angular/forms'; // استيراد وحدات النماذج
import {RouterModule} from '@angular/router';
import {CommonModule} from '@angular/common';
import {RegisterComponent} from './components/register/register.component';

@NgModule({
  declarations: [
    AppComponent,
    AcceuiComponent, // "Acceui" يبقى كما هو هنا
    CompteComponent,
    OffreComponent,
    FactureComponent,
    InternetComponent,
    LoginComponent,
    RegisterComponent,
  ],
  imports: [
    BrowserModule,
    HttpClientModule, // إضافة HttpClientModule هنا
    AppRoutingModule, // وحدة التوجيه
    FormsModule, // لتفعيل استخدام ngModel
    ReactiveFormsModule, // للنماذج التفاعلية
    RouterModule,
    CommonModule,
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule { }
