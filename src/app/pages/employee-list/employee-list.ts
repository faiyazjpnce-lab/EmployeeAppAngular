import { Component, inject, OnInit, signal } from '@angular/core';
import { IEmployeeListModel } from '../../models/Employee.Model';
import { EmployeeService } from '../../services/employee-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-employee-list',
  imports: [RouterLink],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList implements OnInit{

  employeeList = signal<IEmployeeListModel[]>([]);
  employeeService = inject(EmployeeService);
  

  ngOnInit(): void {
    this.getAllEmp();
  }

  getAllEmp(){
    this.employeeService.getAllEmployees().subscribe({
      next:(result:IEmployeeListModel[])=> {
        this.employeeList.set(result);
      }
    })

  }

  onDeleteEmployee(id:number) {
    debugger
    const isDelete = confirm("Are you sure want to delete");
    if(isDelete)
    {this.employeeService.deleteEmployee(id).subscribe({
      next: (result: any) => {
        debugger
        alert('Employee deleted successfully')
        this.getAllEmp();
      },
      error: (error) => {
        debugger
      }
    })
  }
    
  }


  
}
