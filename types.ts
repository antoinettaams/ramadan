export interface Product {
  id: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  imageUrl: string;
  gallery: string[];
  benefits: string[];
  targetAudience: string;
}

export interface OrderFormInputs {
  fullName: string;
  phone: string;
  city: string;
  quantity: number;
}