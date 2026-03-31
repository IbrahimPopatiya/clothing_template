import React, { useState } from 'react';
import { useConfig } from '../context/ConfigContext';
import { ShopConfig, Product, Banner } from '../types';
import { Plus, Trash2, Edit2, Save, X, Settings, Package, Image as ImageIcon, LogOut, Upload, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { uploadImage } from '../services/imageUploadService';

const Admin: React.FC = () => {
  const { config, updateConfig } = useConfig();
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'shop' | 'products' | 'banners'>('shop');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedImageUrl, setUploadedImageUrl] = useState('');

  if (!config) return null;

  const handleShopUpdate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newConfig: ShopConfig = {
      ...config,
      shop: {
        ...config.shop,
        name: formData.get('name') as string,
        description: formData.get('description') as string,
        whatsappNumber: formData.get('whatsappNumber') as string,
        email: formData.get('email') as string,
        phone: formData.get('phone') as string,
        address: formData.get('address') as string,
        locationUrl: formData.get('locationUrl') as string,
        instagramUrl: formData.get('instagramUrl') as string,
        whatsappMessage: formData.get('whatsappMessage') as string,
        whatsappCartMessage: formData.get('whatsappCartMessage') as string,
      }
    };
    updateConfig(newConfig);
    alert('Shop settings updated!');
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const url = await uploadImage(file);
      setUploadedImageUrl(url);
    } catch (error: any) {
      alert('Upload failed: ' + (error.message || 'Unknown error'));
    } finally {
      setIsUploading(false);
    }
  };

  const handleAddProduct = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newProduct: Product = {
      id: Date.now().toString(),
      name: formData.get('name') as string,
      price: Number(formData.get('price')),
      originalPrice: formData.get('originalPrice') ? Number(formData.get('originalPrice')) : undefined,
      discount: formData.get('discount') ? Number(formData.get('discount')) : undefined,
      description: formData.get('description') as string,
      image: uploadedImageUrl || (formData.get('image') as string),
      category: formData.get('category') as string,
      onOffer: formData.get('onOffer') === 'on',
      trending: formData.get('trending') === 'on',
      mostSold: formData.get('mostSold') === 'on',
      isLatest: formData.get('isLatest') === 'on',
    };
    updateConfig({
      ...config,
      products: [...config.products, newProduct]
    });
    setIsAddingProduct(false);
    setUploadedImageUrl('');
  };

  const handleUpdateProduct = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingProduct) return;
    const formData = new FormData(e.currentTarget);
    const updatedProduct: Product = {
      ...editingProduct,
      name: formData.get('name') as string,
      price: Number(formData.get('price')),
      originalPrice: formData.get('originalPrice') ? Number(formData.get('originalPrice')) : undefined,
      discount: formData.get('discount') ? Number(formData.get('discount')) : undefined,
      description: formData.get('description') as string,
      image: uploadedImageUrl || editingProduct.image,
      category: formData.get('category') as string,
      onOffer: formData.get('onOffer') === 'on',
      trending: formData.get('trending') === 'on',
      mostSold: formData.get('mostSold') === 'on',
      isLatest: formData.get('isLatest') === 'on',
    };
    updateConfig({
      ...config,
      products: config.products.map(p => p.id === editingProduct.id ? updatedProduct : p)
    });
    setEditingProduct(null);
    setUploadedImageUrl('');
  };

  const handleAddBanner = () => {
    const newBanner: Banner = {
      id: Date.now().toString(),
      image: 'https://picsum.photos/seed/banner/1920/1080',
      title: 'New Event',
      subtitle: 'Event Description'
    };
    updateConfig({
      ...config,
      shop: {
        ...config.shop,
        banners: [...config.shop.banners, newBanner]
      }
    });
  };

  const handleUpdateBanner = (id: string, field: keyof Banner, value: string) => {
    updateConfig({
      ...config,
      shop: {
        ...config.shop,
        banners: config.shop.banners.map(b => b.id === id ? { ...b, [field]: value } : b)
      }
    });
  };

  const handleDeleteBanner = (id: string) => {
    updateConfig({
      ...config,
      shop: {
        ...config.shop,
        banners: config.shop.banners.filter(b => b.id !== id)
      }
    });
  };

  const handleDeleteProduct = (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      updateConfig({
        ...config,
        products: config.products.filter(p => p.id !== id)
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-12">
        <h1 className="text-4xl font-bold tracking-tight">Admin Panel</h1>
        <div className="flex bg-gray-100 p-1 rounded-xl">
          <button onClick={() => setActiveTab('shop')} className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'shop' ? 'bg-white shadow-sm' : 'text-gray-500 hover:text-black'}`}><Settings size={16} /><span>Shop</span></button>
          <button onClick={() => setActiveTab('banners')} className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'banners' ? 'bg-white shadow-sm' : 'text-gray-500 hover:text-black'}`}><ImageIcon size={16} /><span>Banners</span></button>
          <button onClick={() => setActiveTab('products')} className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'products' ? 'bg-white shadow-sm' : 'text-gray-500 hover:text-black'}`}><Package size={16} /><span>Products</span></button>
          <button onClick={logout} className="flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-bold text-red-500 hover:bg-red-50 transition-all ml-2"><LogOut size={16} /><span>Logout</span></button>
        </div>
      </div>

      {activeTab === 'shop' && (
        <div className="max-w-2xl bg-white border border-black/5 p-8 rounded-3xl shadow-sm">
          <form onSubmit={handleShopUpdate} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Shop Name</label>
              <input name="name" defaultValue={config.shop.name} className="w-full px-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Description</label>
              <textarea name="description" defaultValue={config.shop.description} rows={3} className="w-full px-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5 resize-none" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-500">WhatsApp Number</label>
                <input name="whatsappNumber" defaultValue={config.shop.whatsappNumber} className="w-full px-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Phone</label>
                <input name="phone" defaultValue={config.shop.phone} className="w-full px-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Email</label>
              <input name="email" defaultValue={config.shop.email} className="w-full px-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Address</label>
              <input name="address" defaultValue={config.shop.address} className="w-full px-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Google Maps Embed URL</label>
              <input name="locationUrl" defaultValue={config.shop.locationUrl} className="w-full px-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Instagram URL</label>
              <input name="instagramUrl" defaultValue={config.shop.instagramUrl} className="w-full px-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Single Product WhatsApp Message</label>
              <textarea name="whatsappMessage" defaultValue={config.shop.whatsappMessage} rows={2} className="w-full px-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5 resize-none" placeholder="Use {productName} and {productImage}" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Cart WhatsApp Message</label>
              <textarea name="whatsappCartMessage" defaultValue={config.shop.whatsappCartMessage} rows={3} className="w-full px-4 py-3 bg-gray-50 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5 resize-none" placeholder="Use {items} and {total}" />
            </div>
            <button type="submit" className="w-full bg-black text-white py-4 rounded-xl font-bold hover:opacity-90 transition-opacity">Save Settings</button>
          </form>
        </div>
      )}

      {activeTab === 'banners' && (
        <div className="space-y-8">
          <div className="flex justify-end">
            <button onClick={handleAddBanner} className="flex items-center space-x-2 bg-black text-white px-6 py-3 rounded-full font-bold hover:scale-105 transition-transform"><Plus size={18} /><span>Add Banner</span></button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {config.shop.banners.map(banner => (
              <div key={banner.id} className="bg-white border border-black/5 p-6 rounded-3xl space-y-4">
                <img src={banner.image} className="w-full h-40 object-cover rounded-2xl" referrerPolicy="no-referrer" />
                <input value={banner.title} onChange={e => handleUpdateBanner(banner.id, 'title', e.target.value)} className="w-full px-4 py-2 bg-gray-50 rounded-xl font-bold" placeholder="Title" />
                <input value={banner.subtitle} onChange={e => handleUpdateBanner(banner.id, 'subtitle', e.target.value)} className="w-full px-4 py-2 bg-gray-50 rounded-xl text-sm" placeholder="Subtitle" />
                <input value={banner.image} onChange={e => handleUpdateBanner(banner.id, 'image', e.target.value)} className="w-full px-4 py-2 bg-gray-50 rounded-xl text-xs" placeholder="Image URL" />
                <button onClick={() => handleDeleteBanner(banner.id)} className="w-full py-2 text-red-500 text-sm font-bold hover:bg-red-50 rounded-xl transition-colors">Delete Banner</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'products' && (
        <div className="space-y-8">
          <div className="flex justify-end">
            <button onClick={() => setIsAddingProduct(true)} className="flex items-center space-x-2 bg-black text-white px-6 py-3 rounded-full font-bold hover:scale-105 transition-transform"><Plus size={18} /><span>Add Product</span></button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {config.products.map((product) => (
              <div key={product.id} className="bg-white border border-black/5 p-6 rounded-2xl flex space-x-4">
                <img src={product.image} className="w-24 h-24 object-cover rounded-lg" referrerPolicy="no-referrer" />
                <div className="flex-grow">
                  <h3 className="font-bold">{product.name}</h3>
                  <p className="text-sm text-gray-500">${product.price}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {product.onOffer && <span className="text-[10px] bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-bold">Offer</span>}
                    {product.trending && <span className="text-[10px] bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full font-bold">Trending</span>}
                    {product.mostSold && <span className="text-[10px] bg-green-100 text-green-600 px-2 py-0.5 rounded-full font-bold">Best Seller</span>}
                    {product.isLatest && <span className="text-[10px] bg-purple-100 text-purple-600 px-2 py-0.5 rounded-full font-bold">Latest</span>}
                  </div>
                  <div className="flex space-x-2 mt-4">
                    <button onClick={() => setEditingProduct(product)} className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"><Edit2 size={14} /></button>
                    <button onClick={() => handleDeleteProduct(product.id)} className="p-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-100 transition-colors"><Trash2 size={14} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {(isAddingProduct || editingProduct) && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white w-full max-w-lg rounded-3xl p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold">{isAddingProduct ? 'Add Product' : 'Edit Product'}</h2>
              <button onClick={() => { setIsAddingProduct(false); setEditingProduct(null); }} className="p-2 hover:bg-gray-100 rounded-full"><X size={20} /></button>
            </div>
            <form onSubmit={isAddingProduct ? handleAddProduct : handleUpdateProduct} className="space-y-4">
              <input name="name" defaultValue={editingProduct?.name} required className="w-full px-4 py-2 bg-gray-50 rounded-xl" placeholder="Name" />
              <div className="grid grid-cols-2 gap-4">
                <input name="price" type="number" defaultValue={editingProduct?.price} required className="w-full px-4 py-2 bg-gray-50 rounded-xl" placeholder="Price" />
                <input name="originalPrice" type="number" defaultValue={editingProduct?.originalPrice} className="w-full px-4 py-2 bg-gray-50 rounded-xl" placeholder="Original Price (Optional)" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input name="category" defaultValue={editingProduct?.category} required className="w-full px-4 py-2 bg-gray-50 rounded-xl" placeholder="Category" />
                <input name="discount" type="number" defaultValue={editingProduct?.discount} className="w-full px-4 py-2 bg-gray-50 rounded-xl" placeholder="Discount %" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-500">Product Image</label>
                <div className="flex items-center space-x-4">
                  {(uploadedImageUrl || editingProduct?.image) && (
                    <img src={uploadedImageUrl || editingProduct?.image} className="w-16 h-16 object-cover rounded-xl border border-black/5" alt="Preview" />
                  )}
                  <label className="flex-grow flex items-center justify-center px-4 py-3 bg-gray-50 rounded-xl border-2 border-dashed border-black/10 hover:border-black/20 cursor-pointer transition-colors">
                    {isUploading ? (
                      <Loader2 className="animate-spin text-gray-400" size={20} />
                    ) : (
                      <>
                        <Upload size={20} className="text-gray-400 mr-2" />
                        <span className="text-sm text-gray-500">{uploadedImageUrl ? 'Change Image' : 'Upload Image'}</span>
                      </>
                    )}
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" disabled={isUploading} />
                  </label>
                </div>
              </div>
              <textarea name="description" defaultValue={editingProduct?.description} rows={3} className="w-full px-4 py-2 bg-gray-50 rounded-xl resize-none" placeholder="Description" />
              <div className="grid grid-cols-2 gap-4">
                <label className="flex items-center space-x-2 text-sm"><input type="checkbox" name="onOffer" defaultChecked={editingProduct?.onOffer} /><span>On Offer</span></label>
                <label className="flex items-center space-x-2 text-sm"><input type="checkbox" name="trending" defaultChecked={editingProduct?.trending} /><span>Trending</span></label>
                <label className="flex items-center space-x-2 text-sm"><input type="checkbox" name="mostSold" defaultChecked={editingProduct?.mostSold} /><span>Most Sold</span></label>
                <label className="flex items-center space-x-2 text-sm"><input type="checkbox" name="isLatest" defaultChecked={editingProduct?.isLatest} /><span>Latest</span></label>
              </div>
              <button type="submit" className="w-full bg-black text-white py-4 rounded-xl font-bold mt-4">{isAddingProduct ? 'Add Product' : 'Save Changes'}</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin;
