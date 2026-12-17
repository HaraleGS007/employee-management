import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { EmployeeMasterService } from '../../../services/employee-master-service';

@Component({
  selector: 'app-employee-master',
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './employee-master.html',
  styleUrl: './employee-master.scss',
})
export class EmployeeMaster implements OnInit{

departmentList:any[] = [
  {depId:1, departmentName:"Sales"},
  {depId:2, departmentName:"IT"},
  {depId:3, departmentName:"Sales"}
]

contractorList:any[] = [
  {depId:1, contractorName:"Sales"},
  {depId:2, departmentName:"IT"},
  {depId:3, departmentName:"Sales"}
]

isEdit:boolean = false;
empForm:FormGroup;
empAllData:any[] = [];

constructor(private fb:FormBuilder, private dataService:EmployeeMasterService){
  this.empForm = this.fb.group(({
    name: ['', Validators.required],
    email:['', Validators.required],
    con_number:['', Validators.required],
    department:['', Validators.required],
    status :['', Validators.required],
    gender:['', Validators.required],
    contractorName:[''],
    date:['']
  }))
}

ngOnInit(): void {
  this.getEmplist()
}


getEmplist(){
  this.dataService.getEmpData().subscribe((res:any)=>{
    this.empAllData = res;
  })
}

submit(){
if(this.empForm.valid){
const formData = {
  ...this.empForm.value
}

this.dataService.addEmpData(formData).subscribe((res:any)=>{
  if(res===200){
    alert("Data saved successfully...")
  }
      alert("Data saved successfully...");
        this.getEmplist();
        this.empForm.reset();

})

}else{
this.empForm.markAllAsTouched();
alert("Please fill all requred fields...!")
}
}

update(){
if(this.empForm.valid){
const formData = {
  ...this.empForm.value
}

this.dataService.addEmpData(formData).subscribe((res:any)=>{
  if(res===200){
    alert("Data saved successfully...")
  }
      alert("Data Update successfully...");
        this.getEmplist();
        this.empForm.reset();

})

}else{
this.empForm.markAllAsTouched();
alert("Please fill all requred fields...!")
}
}

editData(item:any){

}

deleteData(id:any){

}

}
