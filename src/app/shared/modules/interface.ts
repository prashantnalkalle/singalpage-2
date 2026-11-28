export interface Ipost {
    title:string,
    content:string,
    postId:number,
    _id:string
}


export interface Ipostres {
    message:string,
    post?:Ipost[] | Ipost
}



export interface Ierror {
    message:string,
    err:string
}