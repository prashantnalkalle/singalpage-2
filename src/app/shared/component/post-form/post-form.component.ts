import { Component, Inject, OnInit } from '@angular/core';
import { Ierror, Ipost } from '../../modules/interface';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { PostService } from '../../service/post.service';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {
  isinEditmode:boolean = false
  
  editObj!:Ipost

  postIdArr:number[] =[1,2,3,4,5,6,7,8,9,10]

  constructor(
    private _service:PostService,
    private _snackbar:SnackbarService, 
    private _matdialogref:MatDialogRef<PostFormComponent>,
    @Inject(MAT_DIALOG_DATA) data:Ipost
  ) {
     this.createform()
    if(data) { 
      this.isinEditmode = true
      this.editObj = data

      this.postForm.patchValue(this.editObj)
    }

   }

  ngOnInit(): void {
  }
  postForm!:FormGroup


  createform() {
    this.postForm = new FormGroup({
      title:new FormControl(null,[Validators.required]),
      content:new FormControl(null,[Validators.required]),
      postId:new FormControl(9,[Validators.required])
    })
  }



  get f() {
    return this.postForm.controls
  }


  SubmitPost() {
    if(this.postForm.invalid) {
      this.postForm.markAllAsTouched()
      this._snackbar.Errorsnackbar('Please Fill all the fields!!')
      return 
    }

    let post:Ipost = this.postForm.value

    this._service.CreatePost(post).subscribe({
      next:res =>{
        this._snackbar.SuccessSnackbar(res.message)

        this._matdialogref.close(res.post)
      },
      error:(err:Ierror) =>{
        this._snackbar.Errorsnackbar(err.message)
      }
    })

  }

  UpdatePost() {
    if(this.postForm.invalid) {
      this._snackbar.Errorsnackbar('Please fill all the fields!!')
      this.postForm.markAllAsTouched()

      return
    }

    let post:Ipost = {...this.postForm.value,_id:this.editObj._id}

    this._service.UpdatePost(post).subscribe({
      next:res =>{
        this.isinEditmode = false
        this._snackbar.SuccessSnackbar(res.message)

        this._matdialogref.close(res.post)

      },
      error:(err:Ierror) => {
        this._snackbar.Errorsnackbar(err.message)
      }
    })


  }

  onclose(){
    this._matdialogref.close()
  }


}
