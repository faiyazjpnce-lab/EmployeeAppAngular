import { Component, inject, OnInit, signal } from '@angular/core';
import { DesignationListModel,DesignationModel, DepartmentModel } from '../../models/Department.model';
import { Master } from '../../services/master';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-designation',
  imports: [FormsModule],
  templateUrl: './designation.html',
  styleUrl: './designation.css',
})
export class Designation implements OnInit{
  newDesignatonObj: DesignationModel = new DesignationModel();

  masterService = inject(Master)
  designationList=  signal<DesignationListModel[]>([])
 deptList=  signal<DepartmentModel[]>([])
isEditMode : boolean=true;
 
  
   ngOnInit(): void {
    this.getAllDesignations();
    this.getAllDepartments();
    
  }

  getAllDepartments(){

    this.masterService.getAllDept().subscribe({
      next:(result:any)=>{
        this.deptList.set(result);

      }
    })
  }

   onSaveDesignation() {
    debugger
    this.masterService.saveDesignation(this.newDesignatonObj).subscribe({
      next: (result: any) => {
        debugger
        alert('Designation added successfully')
        this.getAllDesignations();
      },
      error: (error) => {
        debugger
      }
    })
  }


  onUpdateDesignation() {
    debugger
    this.masterService.updateDesignation(this.newDesignatonObj, this.newDesignatonObj.designationId).subscribe({
      next: (result: any) => {
        debugger
        alert('Designation updated successfully')
        this.getAllDesignations();
      },
      error: (error) => {
        debugger
      }
    })
  }


onDeleteDesignation(id:number) {
    debugger
    const isDelete = confirm("Are you sure want to delete");
    if(isDelete)
    {this.masterService.deleteDesignation(id).subscribe({
      next: (result: any) => {
        debugger
        alert('Designation deleted successfully')
        this.getAllDesignations();
      },
      error: (error) => {
        debugger
      }
    })
  }
    
  }


onEditDesignation(data: DesignationListModel){
  this.isEditMode = false;
  const strData = JSON.stringify(data);
  const parseData = JSON.parse(strData);
  this.newDesignatonObj = parseData;

}

onReset(){
  this.newDesignatonObj  = new DesignationListModel();
  this.isEditMode = true;
}
  getAllDesignations() {
    this.masterService.getAllDesignations().subscribe({
      next: (result: any) => {
        debugger
        this.designationList.set(result);
      }

    })

}
}


