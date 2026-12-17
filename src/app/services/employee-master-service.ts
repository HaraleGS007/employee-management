import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class EmployeeMasterService {
  
  baseUrl:string = environment.mainUrl;

  constructor(private http:HttpClient){

  }

  
  getEmpData(){
   return this.http.get(`${this.baseUrl}/employeeData`)
  }

  addEmpData(data:any){
    return this.http.post(`${this.baseUrl}/employeeData`, data)
  }

  updateEmp(data:any, id:any){
    return this.http.put(`${this.baseUrl}/employeeData`,data,id)
  }

  deleteEmp(id:any){
    return this.http.delete(`${this.baseUrl}/employeeData`,id)
  }



}
