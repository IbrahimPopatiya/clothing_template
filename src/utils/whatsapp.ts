import { Product } from '../types';

/**
 * Utility to generate dynamic WhatsApp order messages.
 */
export const buildProductOrderMessage = (product: Product, template: string): string => {
  // Ensuring default template if missing
  const activeTemplate = template || "Hello, I am interested in purchasing this product: {productName}. Here is the image URL: {productImage}. Could you provide more details?";
  
  // Replace placeholders and include price for completeness
  const message = activeTemplate
    .replace('{productName}', product.name)
    .replace('{productImage}', product.image)
    .replace('{productPrice}', `₹${product.price}`);
  
  return encodeURIComponent(message);
};

export const buildCartOrderMessage = (cart: Product[], total: number, template: string): string => {
  const activeTemplate = template || "Hello, I want to order these products:\n{items}\n\nTotal: ₹{total}\n\nPlease confirm availability.";
  
  // Format the item list with names, prices, and image URLs for preview
  const itemsList = cart.map((p, i) => `${i + 1}. ${p.name} - ₹${p.price} (Image: ${p.image})`).join('\n');
  
  const message = activeTemplate
    .replace('{items}', itemsList)
    .replace('{total}', total.toString());
  
  return encodeURIComponent(message);
};
