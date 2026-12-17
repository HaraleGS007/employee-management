import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { Dashboard } from '../components/dashboard/dashboard';
import { EmployeeMaster } from '../components/employee-master/employee-master';
import { CompanyMaster } from '../components/company-master/company-master';
import { DepartmentMaster } from '../components/department-master/department-master';
import { EmployeeReport } from '../components/employee-report/employee-report';
import { Header } from './header/header';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

const route :Routes = [
  {path:'',
    component: Header,
    children:[
      {
        path:'dashboard',
        component:Dashboard
      },
      
      {
       path:'employee-master',
       component:EmployeeMaster
      },
    
      {
        path:'company-master',
        component:CompanyMaster
      },

      {path:'department-master',
        component:DepartmentMaster
      },

      {path:'employee-report',
        component:EmployeeReport
      }
    ]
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
export class LayoutModule { }
