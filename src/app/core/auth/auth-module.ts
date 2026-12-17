import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { Login } from './login/login';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

const route : Routes = [
  {path:'',
    component:Login
  }
]

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild(route)
  ]
})

export class AuthModule { 


}
