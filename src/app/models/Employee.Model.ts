import { NgPlural } from "@angular/common";

export class EmployeeModel {

  employeeId: number;
  name: string;
  contactNo: string;
  email: string;
  city: string;
  state:string;
  pincode: string;
  altContactNo: string;
  address: string;
  designationId: number;
  createdDate: Date;
  modifiedDate: Date;
  role: string;

  constructor(){
    this.employeeId = 0,
    this.name= '',
    this.contactNo = '',
    this.email = '',
    this.city = '',
    this.state = '',
    this.pincode= '',
    this.altContactNo = '',
    this.address = '',
    this.designationId = 0,
    this.createdDate = new Date(),
    this.modifiedDate = new Date(),
    this.role = ''
}
} 


export interface IEmployeeListModel {

  employeeId: number;
  name: string;
  contactNo: string;
  email: string;
  city: string;
  pincode: string;
  altContactNo: string;
  address: string;
  role: string;

  createdDate: Date;
  modifiedDate: Date;

  designationName: string;
  departmentName: string;

  departmentId:number;
  designationId:number;
}


export class searchEmployeeModel{
   name?: string;
departmentId?:string ;
  designationId?:string;

  
  role?:string
  constructor(){
    
    this.name= '',
   this.departmentId= "All",
    this.designationId= "All",
   
    this.role = "All"
}
}
