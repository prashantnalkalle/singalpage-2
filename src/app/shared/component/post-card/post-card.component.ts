import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Ierror, Ipost } from '../../modules/interface';
import { MatDialog, MatDialogClose, MatDialogConfig } from '@angular/material/dialog';
import { PostService } from '../../service/post.service';
import { SnackbarService } from '../../service/snackbar.service';
import { PostFormComponent } from '../post-form/post-form.component';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { filter, switchMap } from 'rxjs';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {
  @Input() postObj!:Ipost
  @Output() emitremoveId:EventEmitter<string> = new EventEmitter<string>()
  constructor(
    private _mat_dialog:MatDialog,
    private _service:PostService,
    private _snackbar:SnackbarService
  ) { }

  ngOnInit(): void {
  }

  onEdit() {
    let config = new MatDialogConfig
    config.width='600px',
    config.data = this.postObj
    
    let matdialogref = this._mat_dialog.open(PostFormComponent,config)

    matdialogref.afterClosed().subscribe(res =>{
     if(res){
       this.postObj = res
     }
    })
    


  }

  onRemove() {
    let config = new MatDialogConfig
    config.width='600px'
    config.data = `Are You Sure You want to remove post with id ${this.postObj._id}?`

    config.disableClose = true

    let matdialogref = this._mat_dialog.open(GetConfirmComponent,config)

    matdialogref.afterClosed().pipe(
      filter(res => Boolean(res) || res),
      switchMap(() => this._service.RemovePost(this.postObj._id))
    )
    .subscribe({
      next:res =>{
        this.emitremoveId.emit(this.postObj._id)
        this._snackbar.SuccessSnackbar(res.message)

      },
      error:(err) =>{
        console.log(err)
        this._snackbar.Errorsnackbar(err.error.message)
      }
    })

  }

}
