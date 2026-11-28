import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PostDashComponent } from './shared/component/post-dash/post-dash.component';
import { PageNotFoundComponent } from './shared/component/page-not-found/page-not-found.component';

const routes: Routes = [
  {
    path:'posts',
    component:PostDashComponent
  },
  {
    path:'',
    redirectTo:'posts',
    pathMatch:'full'
  },
  {
    path:'**',
    component:PageNotFoundComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
