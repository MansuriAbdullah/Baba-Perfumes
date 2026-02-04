import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { Plus, Trash2, Edit2, Check, X, ArrowLeft, Upload } from 'lucide-react';
import { Link } from 'react-router-dom';

const AVAILABLE_COLORS = [
    { name: 'Red', value: 'red' },
    { name: 'Blue', value: 'blue' },
    { name: 'Green', value: 'green' },
    { name: 'Black', value: 'black' },
    { name: 'White', value: 'white' },
    { name: 'Gold', value: '#ffd700' }, // Gold needs hex usually or CSS name if supported
    { name: 'Silver', value: 'silver' },
    { name: 'Pink', value: 'pink' },
    { name: 'Purple', value: 'purple' },
    { name: 'Brown', value: 'brown' },
    { name: 'Yellow', value: 'yellow' },
    { name: 'Orange', value: 'orange' },
];

const Admin = () => {
    const { products, addProduct, updateProduct, deleteProduct } = useShop();
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');

    // Auth Form
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        description: '',
        image: '',
        colors: [] // Changed to array
    });

    const handleLogin = (e) => {
        e.preventDefault();
        if (password === 'admin123') {
            setIsAuthenticated(true);
        } else {
            alert("Invalid Password");
        }
    };

    const handleEdit = (product) => {
        setEditingId(product.id);
        setFormData({
            ...product,
            colors: Array.isArray(product.colors) ? product.colors : []
        });
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            deleteProduct(id);
        }
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData({ ...formData, image: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleColorToggle = (colorValue) => {
        setFormData(prev => {
            const currentColors = prev.colors || [];
            if (currentColors.includes(colorValue)) {
                return { ...prev, colors: currentColors.filter(c => c !== colorValue) };
            } else {
                return { ...prev, colors: [...currentColors, colorValue] };
            }
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const productData = {
            ...formData,
            price: Number(formData.price),
            // colors is already an array of strings
        };

        if (editingId) {
            updateProduct({ ...productData, id: editingId });
            setEditingId(null);
        } else {
            addProduct(productData);
        }

        // Reset form
        setFormData({ name: '', price: '', description: '', image: '', colors: [] });
    };

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center p-4">
                <form onSubmit={handleLogin} className="bg-white/5 border border-white/10 p-8 rounded-2xl w-full max-w-md space-y-6">
                    <h2 className="text-2xl font-bold text-white text-center">Admin Access</h2>
                    <input
                        type="password"
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-black border border-white/20 rounded-lg px-4 py-3 text-white outline-none focus:border-pink-500 transition-colors"
                    />
                    <button type="submit" className="w-full bg-pink-600 text-white font-bold py-3 rounded-lg hover:bg-pink-700 transition-colors">
                        Login
                    </button>
                    <div className="text-center">
                        <Link to="/" className="text-gray-400 hover:text-white text-sm">Back to Website</Link>
                    </div>
                </form>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-black text-white p-6 md:p-12">
            <div className="max-w-6xl mx-auto">
                <div className="flex items-center justify-between mb-12">
                    <div className="flex items-center gap-4">
                        <Link to="/" className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
                            <ArrowLeft size={24} />
                        </Link>
                        <h1 className="text-3xl font-bold">Product Management</h1>
                    </div>
                    <button onClick={() => setIsAuthenticated(false)} className="px-4 py-2 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20">
                        Logout
                    </button>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Form Section */}
                    <div className="lg:col-span-1">
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sticky top-6">
                            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                                {editingId ? <Edit2 size={20} /> : <Plus size={20} />}
                                {editingId ? 'Edit Product' : 'Add New Product'}
                            </h3>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Product Name</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full bg-black border border-white/20 rounded-lg px-4 py-2 text-white outline-none focus:border-pink-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Price (₹)</label>
                                    <input
                                        type="number"
                                        required
                                        value={formData.price}
                                        onChange={e => setFormData({ ...formData, price: e.target.value })}
                                        className="w-full bg-black border border-white/20 rounded-lg px-4 py-2 text-white outline-none focus:border-pink-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Description</label>
                                    <textarea
                                        required
                                        value={formData.description}
                                        onChange={e => setFormData({ ...formData, description: e.target.value })}
                                        className="w-full bg-black border border-white/20 rounded-lg px-4 py-2 text-white outline-none focus:border-pink-500 min-h-[100px]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Product Image</label>
                                    <div className="border border-white/20 border-dashed rounded-lg p-4 text-center cursor-pointer hover:border-pink-500 transition-colors relative">
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageUpload}
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                            required={!formData.image}
                                        />
                                        <div className="flex flex-col items-center">
                                            {formData.image ? (
                                                <img src={formData.image} alt="Preview" className="w-full h-32 object-contain rounded-lg" />
                                            ) : (
                                                <>
                                                    <Upload size={24} className="text-gray-400 mb-2" />
                                                    <span className="text-sm text-gray-400">Click to upload image</span>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-400 mb-2">Select Colors</label>
                                    <div className="flex flex-wrap gap-2">
                                        {AVAILABLE_COLORS.map(color => (
                                            <button
                                                key={color.value}
                                                type="button"
                                                onClick={() => handleColorToggle(color.value)}
                                                className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${formData.colors.includes(color.value)
                                                        ? 'bg-pink-600 text-white border-pink-600'
                                                        : 'bg-black text-gray-400 border-white/20 hover:border-white/40'
                                                    }`}
                                            >
                                                {color.name}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex gap-3 pt-4">
                                    <button type="submit" className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 rounded-lg hover:shadow-lg transition-all">
                                        {editingId ? 'Update Product' : 'Add Product'}
                                    </button>
                                    {editingId && (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setEditingId(null);
                                                setFormData({ name: '', price: '', description: '', image: '', colors: [] });
                                            }}
                                            className="px-4 bg-gray-700 rounded-lg hover:bg-gray-600"
                                        >
                                            <X size={20} />
                                        </button>
                                    )}
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* List Section */}
                    <div className="lg:col-span-2 space-y-4">
                        {products.map(product => (
                            <div key={product.id} className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col md:flex-row gap-6 items-center">
                                <img src={product.image} alt={product.name} className="w-24 h-24 object-cover rounded-lg bg-black" />
                                <div className="flex-1 text-center md:text-left">
                                    <h3 className="text-xl font-bold">{product.name}</h3>
                                    <p className="text-gray-400 text-sm mb-2">{product.description}</p>
                                    <p className="text-pink-400 font-bold">₹{product.price.toLocaleString()}</p>
                                    <div className="flex gap-1 mt-2 justify-center md:justify-start">
                                        {product.colors && product.colors.map(c => (
                                            <span key={c} className="w-4 h-4 rounded-full border border-white/30" style={{ backgroundColor: c }} title={c} />
                                        ))}
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <button onClick={() => handleEdit(product)} className="p-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition-colors">
                                        <Edit2 size={20} />
                                    </button>
                                    <button onClick={() => handleDelete(product.id)} className="p-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors">
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Admin;
