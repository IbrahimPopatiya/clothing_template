export interface ShopTheme {
  accentColor: string;
  backgroundColor: string;
  textColor: string;
}

export interface Banner {
  id: string;
  image: string;
  title: string;
  subtitle: string;
}

export interface ShopInfo {
  name: string;
  logo: string;
  description: string;
  whatsappNumber: string;
  email: string;
  phone: string;
  address: string;
  locationUrl?: string;
  instagramUrl: string;
  whatsappMessage: string;
  whatsappCartMessage: string;
  theme: ShopTheme;
  banners: Banner[];
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  category: string;
  onOffer: boolean;
  trending: boolean;
  mostSold: boolean;
  isLatest: boolean;
  discount?: number;
}

export interface ShopConfig {
  shop: ShopInfo;
  products: Product[];
}
