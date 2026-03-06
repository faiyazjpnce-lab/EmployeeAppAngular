import { Component, inject, OnInit, signal } from '@angular/core';
import { DepartmentModel } from '../../models/Department.model';
import { FormsModule } from '@angular/forms';
import { Master } from '../../services/master';

@Component({
  selector: 'app-department',
  imports: [FormsModule],
  templateUrl: './department.html',
  styleUrl: './department.css',
})
export class Department implements OnInit{
  newDeptObj : DepartmentModel = new DepartmentModel();

  masterService = inject(Master);
  deptList=  signal<DepartmentModel[]>([])

  ngOnInit(): void {
    this.getAllDepartments();
  }

  onSaveDept() {
    debugger
    this.masterService.saveDept(this.newDeptObj).subscribe({
      next: (result: any) => {
        debugger
        alert('Department added successfully')
        this.getAllDepartments();
      },
      error: (error) => {
        debugger
      }
    })
  }

  onUpdateDept() {
    debugger
    this.masterService.updateDept(this.newDeptObj, this.newDeptObj.departmentId).subscribe({
      next: (result: any) => {
        debugger
        alert('Department updated successfully')
        this.getAllDepartments();
      },
      error: (error) => {
        debugger
      }
    })
  }

 onDeleteDept(id:number) {
    debugger
    const isDelete = confirm("Are you sure want to delete");
    if(isDelete)
    {this.masterService.deleteDept(id).subscribe({
      next: (result: any) => {
        debugger
        alert('Department deleted successfully')
        this.getAllDepartments();
      },
      error: (error) => {
        debugger
      }
    })
  }
    
  }


onEditDept(data: DepartmentModel){
  const strData = JSON.stringify(data);
  const parseData = JSON.parse(strData);
  this.newDeptObj = parseData;

}

onReset(){
  this.newDeptObj  = new DepartmentModel();
}

  getAllDepartments(){

    this.masterService.getAllDept().subscribe({
      next:(result:any)=>{
        this.deptList.set(result);

      }
    })
  }

}
