import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {

  constructor(
    private snackbar:MatSnackBar
  ) { }


  SuccessSnackbar(msg:string) {
    this.snackbar.open(msg,'Close',{
      duration:3000,
      horizontalPosition:'center',
      verticalPosition:'bottom',
      panelClass:'bg-success'
    })
  }

  Errorsnackbar(msg:string) {
    this.snackbar.open(msg,'close',{
      duration:3000,
      horizontalPosition:'center',
      verticalPosition:'bottom',
      panelClass:'bg-danger'
    })
  }


  
}
