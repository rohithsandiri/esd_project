export interface User{
    username:string;
}
export interface Product{
    id:number;
    title:string;
    price:number;
    descripotion:string;
    category:string;
    imagr:string;
    rating:{
        rate:number;
        count:number;
    };
}
