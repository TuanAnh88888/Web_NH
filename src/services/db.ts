export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  quantity: number;
  description: string;
  image: string;
  isFeatured?: boolean;
}

export interface Order {
  id: string;
  userId: string;
  username: string;
  items: { productId: string; name: string; quantity: number; price: number }[];
  totalPrice: number;
  orderDate: string;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Cancelled';
}

const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Bleu de Chanel',
    brand: 'Chanel',
    price: 150,
    quantity: 50,
    description: 'A woody, aromatic fragrance for the man who defies convention.',
    image: 'https://picsum.photos/seed/chanel/400/400',
    isFeatured: true
  },
  {
    id: '2',
    name: 'Sauvage',
    brand: 'Dior',
    price: 120,
    quantity: 30,
    description: 'A radically fresh composition, dictated by a name that has the ring of a manifesto.',
    image: 'https://picsum.photos/seed/dior/400/400',
    isFeatured: true
  },
  {
    id: '3',
    name: 'Black Opium',
    brand: 'YSL',
    price: 110,
    quantity: 40,
    description: 'A captivating floral gourmand scent, twisted with an overdose of black coffee.',
    image: 'https://picsum.photos/seed/ysl/400/400',
    isFeatured: true
  },
  {
    id: '4',
    name: 'Acqua di Gio',
    brand: 'Giorgio Armani',
    price: 100,
    quantity: 60,
    description: 'A fresh, aquatic fragrance that captures the pure freshness and warmth of the Mediterranean Sea.',
    image: 'https://picsum.photos/seed/armani/400/400'
  }
];

export const db = {
  getProducts: (): Product[] => {
    const data = localStorage.getItem('perfume_products');
    if (!data) {
      localStorage.setItem('perfume_products', JSON.stringify(INITIAL_PRODUCTS));
      return INITIAL_PRODUCTS;
    }
    return JSON.parse(data);
  },
  saveProduct: (product: Product) => {
    const products = db.getProducts();
    const index = products.findIndex(p => p.id === product.id);
    if (index > -1) {
      products[index] = product;
    } else {
      products.push(product);
    }
    localStorage.setItem('perfume_products', JSON.stringify(products));
  },
  deleteProduct: (id: string) => {
    const products = db.getProducts().filter(p => p.id !== id);
    localStorage.setItem('perfume_products', JSON.stringify(products));
  },
  getOrders: (): Order[] => {
    const data = localStorage.getItem('perfume_orders');
    return data ? JSON.parse(data) : [];
  },
  saveOrder: (order: Order) => {
    const orders = db.getOrders();
    orders.push(order);
    localStorage.setItem('perfume_orders', JSON.stringify(orders));
  },
  updateOrderStatus: (id: string, status: Order['status']) => {
    const orders = db.getOrders();
    const index = orders.findIndex(o => o.id === id);
    if (index > -1) {
      orders[index].status = status;
      localStorage.setItem('perfume_orders', JSON.stringify(orders));
    }
  }
};
