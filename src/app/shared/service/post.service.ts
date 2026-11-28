import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Ipost, Ipostres } from '../modules/interface';

@Injectable({
  providedIn: 'root'
})
export class PostService {
  private readonly Base_url:string = environment.Base_url
  private readonly Post_url:string= `${this.Base_url}/posts`
  constructor(
    private _http:HttpClient
  ) { }


  fetchPosts():Observable<Ipostres> {

    return this._http.get<Ipostres>(this.Post_url)
  }

  fetchPostbyId (id:string):Observable<Ipostres>{
    let get_url = `${this.Base_url}/posts/${id}`

    return this._http.get<Ipostres>(get_url)
  }


  CreatePost(post:Ipost):Observable<Ipostres>{

    return this._http.post<Ipostres>(this.Post_url,post)
  }


  UpdatePost(post:Ipost) :Observable<Ipostres>{
    let updateUrl = `${this.Base_url}/posts/${post._id}`

    return this._http.patch<Ipostres>(updateUrl,post)
  }


  RemovePost(id:string) :Observable<Ipostres> {
    let removeUrl =`${this.Base_url}/posts/${id}`

    return this._http.delete<Ipostres>(removeUrl)
  }

}
