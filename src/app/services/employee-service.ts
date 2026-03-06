import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { EmployeeModel, IEmployeeListModel } from '../models/Employee.Model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  apiurl: string =  "https://localhost:7243/api/"
  http = inject(HttpClient);




 //for CRUD EMployee
  
  saveEmployee(obj: EmployeeModel){
      return this.http.post(this.apiurl + "Employee/AddEmployee", obj);
    }

    getAllEmployees(): Observable<IEmployeeListModel[]>{
      return this.http.get<IEmployeeListModel[]>(this.apiurl + "Employee/GetAllEmployees")
    }

    getEmployeeById(id:number): Observable<EmployeeModel>{
      return this.http.get<EmployeeModel>(this.apiurl + "Employee/GetEmployeeById/"+id)
    }

    updateEmployee( id:number, obj: EmployeeModel){
        return this.http.put(this.apiurl + "Employee/UpdateEmployee/"+id, obj);
      }

      deleteEmployee( id:number){
    return this.http.delete(this.apiurl + "Employee/DeleteEmployee/"+id);
  }

  searchEmployee(search?: string,departmentId?:string,designationId?:string,role?:string){
    debugger
   // return this.http.get<IEmployeeListModel>(this.apiurl + "Employee/GetEmployeesAdvancedSearch/"+search+"/"+departmentId+"/"+designationId+"/"+role)
   return this.http.get<IEmployeeListModel>(this.apiurl + "Employee/GetEmployeesAdvancedSearch?search="+search+"&departmentId="+departmentId+"&designationId="+designationId+"&role="+role)
    debugger
  }

 // getAllEmployeesSearch(searchedData:IEmployeeListModel[]): Observable<IEmployeeListModel[]>{
  //  debugger
   //   return this.http.post<IEmployeeListModel[]>(this.apiurl + "Employee/GetAllEmployeesBySearchList", searchedData)
   //   debugger
   // }
}
