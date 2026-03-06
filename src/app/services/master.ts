import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { DepartmentModel, DesignationModel ,DesignationListModel} from '../models/Department.model';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class Master {
  
  apiurl: string =  "https://localhost:7243/api/"
  http = inject(HttpClient);

  getAllDept(){
    return this.http.get(this.apiurl + "DepartmentMaster/getAllDepartments");
  }

  saveDept(obj: DepartmentModel){
    debugger
    return this.http.post(this.apiurl + "DepartmentMaster/AddDepartment", obj);
    
    debugger
  }

  updateDept(obj: DepartmentModel, id:number){
    return this.http.put(this.apiurl + "DepartmentMaster/UpdateDepartment/"+id, obj);
  }

  deleteDept( id:number){
    return this.http.delete(this.apiurl + "DepartmentMaster/DeleteDepartment/"+id);
  }



  getAllDesignations():Observable<DesignationListModel[]>{
    return this.http.get<DesignationListModel[]>(this.apiurl + "DesignationMaster/getAllDesignations");
  }

  saveDesignation(obj: DesignationModel){
    return this.http.post(this.apiurl + "DesignationMaster/AddDesignation", obj);
  }

  updateDesignation(obj: DesignationModel, id:number){
    return this.http.put(this.apiurl + "DesignationMaster/UpdateDesignation/"+id, obj);
  }

  deleteDesignation( id:number){
    return this.http.delete(this.apiurl + "DesignationMaster/DeleteDesignation/"+id);
  }

  

}
