
export interface ISidebarItem {
  key: string;
  imgURL: string;
  route: string;
  label: string;
  disable?: boolean;
  hidden?: boolean;
}

export interface ITypeItem {
  key: string;
  imgURL: string;
  route: string;
  label: string;
}

export interface IHotelItem{
  Id:string;
  name:string;
  price:number;
  imgURL1 : string;
  imgURL2 : string;
  imgURL3 : string;
  detail : string;
  location : string;
  typeroom : string;
  priceD:number;
  typeroomD : string;
}
export interface BookingProps {
  hotelid: string | number;
  price: number;
  name: string;
  img: string;
}
