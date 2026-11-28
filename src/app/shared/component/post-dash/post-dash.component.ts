import { Component, OnInit } from '@angular/core';
import { PostService } from '../../service/post.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Ierror, Ipost } from '../../modules/interface';
import { SnackbarService } from '../../service/snackbar.service';
import { PostFormComponent } from '../post-form/post-form.component';

@Component({
  selector: 'app-post-dash',
  templateUrl: './post-dash.component.html',
  styleUrls: ['./post-dash.component.scss']
})
export class PostDashComponent implements OnInit {
  postArr!:Ipost[]
  constructor(
    private _service:PostService,
    private _mat_dialog:MatDialog,
    private snackbar:SnackbarService
  ) { }

  ngOnInit(): void {
    this.getPosts()
  }


  getPosts() {
    this._service.fetchPosts().subscribe({
      next:res => {
        console.log(res)
        
        this.postArr = res.post as Ipost[]
        this.snackbar.SuccessSnackbar(res.message)
        this.postArr.reverse()
      },
      error:(err:Ierror) =>{
        this.snackbar.Errorsnackbar(err.message)
      }
    })

  }

  onAdd() {
    let config = new MatDialogConfig
    config.width='600px'
    
    let matdialogref = this._mat_dialog.open(PostFormComponent,config)

    matdialogref.afterClosed().subscribe((res:Ipost) =>{
      if(res){
        this.postArr.unshift(res)
      }
    })
  }

  removePost(id:string) {
    let index = this.postArr.findIndex(ele => ele._id === id)
    this.postArr.splice(index,1)
  }

}
