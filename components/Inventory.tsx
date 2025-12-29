import React, { useState } from 'react';
import { INVENTORY_DATA, VENDORS_DATA } from '../constants';
import { 
  Package, 
  ShoppingCart, 
  AlertTriangle, 
  RefreshCw, 
  Truck, 
  Plus, 
  Search, 
  Phone, 
  Mail, 
  MapPin, 
  Star, 
  MoreVertical,
  Briefcase
} from 'lucide-react';
import { Vendor } from '../types';

const Inventory: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'stock' | 'vendors'>('stock');
  const [vendors, setVendors] = useState<Vendor[]>(VENDORS_DATA);
  const [isAddVendorOpen, setIsAddVendorOpen] = useState(false);
  const [newVendor, setNewVendor] = useState<Partial<Vendor>>({ status: 'Active' });

  // --- Handlers ---
  const handleAddVendor = (e: React.FormEvent) => {
    e.preventDefault();
    const vendor: Vendor = {
        id: `V${Date.now()}`,
        name: newVendor.name || 'Unknown',
        category: newVendor.category || 'General',
        contactPerson: newVendor.contactPerson || '',
        phone: newVendor.phone || '',
        email: newVendor.email || '',
        address: newVendor.address || '',
        status: (newVendor.status as any) || 'Active',
        rating: 0
    };
    setVendors([...vendors, vendor]);
    setIsAddVendorOpen(false);
    setNewVendor({ status: 'Active' });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Inventory & Procurement</h1>
          <p className="text-slate-500">Manage stock levels, purchase orders, and vendor relationships.</p>
        </div>
        <div className="flex bg-white rounded-lg p-1 border border-slate-200 shadow-sm">
            <button
                onClick={() => setActiveTab('stock')}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-all flex items-center gap-2
                    ${activeTab === 'stock' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            >
                <Package className="w-4 h-4" /> Stock Items
            </button>
            <button
                onClick={() => setActiveTab('vendors')}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-all flex items-center gap-2
                    ${activeTab === 'vendors' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            >
                <Truck className="w-4 h-4" /> Vendor Management
            </button>
        </div>
      </div>

      {/* --- STOCK VIEW --- */}
      {activeTab === 'stock' && (
          <div className="space-y-4">
              <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                  <div className="relative max-w-sm w-full">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input 
                          type="text" 
                          placeholder="Search items..." 
                          className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
                      />
                  </div>
                  <div className="flex gap-2">
                       <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg font-medium shadow-sm hover:bg-slate-50 flex items-center gap-2">
                          <ShoppingCart className="w-4 h-4" /> Purchase Orders
                      </button>
                      <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm flex items-center gap-2">
                          <Plus className="w-4 h-4" /> Add Item
                      </button>
                  </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                      <tr>
                        <th className="px-6 py-4">Item Name</th>
                        <th className="px-6 py-4">Category</th>
                        <th className="px-6 py-4">Stock Level</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Last Restocked</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {INVENTORY_DATA.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50">
                          <td className="px-6 py-4">
                              <div className="font-semibold text-slate-800">{item.itemName}</div>
                              <div className="text-xs text-slate-400">ID: {item.id}</div>
                          </td>
                          <td className="px-6 py-4 text-slate-600">{item.category}</td>
                          <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                  <span className="font-bold text-slate-700">{item.quantity} {item.unit}</span>
                                  {item.quantity <= item.minStockLevel && <AlertTriangle className="w-4 h-4 text-amber-500" />}
                              </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
                                ${item.status === 'In Stock' ? 'bg-green-100 text-green-800' : 
                                  item.status === 'Low Stock' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'}`}>
                              {item.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-slate-600">{item.lastRestocked}</td>
                          <td className="px-6 py-4 text-right">
                            <button className="text-blue-600 hover:text-blue-800 font-medium text-xs flex items-center justify-end gap-1 ml-auto">
                                <RefreshCw className="w-3 h-3" /> Restock
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
          </div>
      )}

      {/* --- VENDOR VIEW --- */}
      {activeTab === 'vendors' && (
          <div className="space-y-4">
              <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                  <div className="relative max-w-sm w-full">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input 
                          type="text" 
                          placeholder="Search vendors..." 
                          className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
                      />
                  </div>
                  <button 
                    onClick={() => setIsAddVendorOpen(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm flex items-center gap-2"
                  >
                      <Plus className="w-4 h-4" /> Add Vendor
                  </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {vendors.map(vendor => (
                      <div key={vendor.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-all relative">
                          <button className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
                              <MoreVertical className="w-5 h-5" />
                          </button>
                          
                          <div className="flex items-center gap-4 mb-4">
                              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                                  <Briefcase className="w-6 h-6" />
                              </div>
                              <div>
                                  <h3 className="font-bold text-slate-800 text-lg">{vendor.name}</h3>
                                  <p className="text-xs text-slate-500">{vendor.category}</p>
                              </div>
                          </div>

                          <div className="space-y-3 mb-4">
                              <div className="flex items-center gap-3 text-sm text-slate-600">
                                  <Phone className="w-4 h-4 text-slate-400" />
                                  <span>{vendor.phone}</span>
                              </div>
                              <div className="flex items-center gap-3 text-sm text-slate-600">
                                  <Mail className="w-4 h-4 text-slate-400" />
                                  <span className="truncate">{vendor.email}</span>
                              </div>
                              <div className="flex items-center gap-3 text-sm text-slate-600">
                                  <MapPin className="w-4 h-4 text-slate-400" />
                                  <span className="truncate">{vendor.address}</span>
                              </div>
                          </div>

                          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                               <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded text-amber-700 text-xs font-bold">
                                   <Star className="w-3 h-3 fill-amber-500 text-amber-500" /> {vendor.rating}
                               </div>
                               <span className={`px-2 py-1 rounded-full text-xs font-bold 
                                  ${vendor.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                   {vendor.status}
                               </span>
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      )}

      {/* --- ADD VENDOR MODAL --- */}
      {isAddVendorOpen && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
             <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden">
                 <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                    <h3 className="font-bold text-lg text-slate-800">Register New Vendor</h3>
                    <button onClick={() => setIsAddVendorOpen(false)} className="text-slate-400 hover:text-slate-600">
                        <Plus className="w-5 h-5 rotate-45" />
                    </button>
                </div>
                <form onSubmit={handleAddVendor} className="p-6 space-y-4">
                     <div className="grid grid-cols-2 gap-4">
                         <div className="col-span-2">
                             <label className="block text-sm font-medium text-slate-700 mb-1">Company Name</label>
                             <input required type="text" className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                 value={newVendor.name || ''} onChange={e => setNewVendor({...newVendor, name: e.target.value})} placeholder="e.g. ABC Supplies" />
                         </div>
                         <div>
                             <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
                             <input type="text" className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                 value={newVendor.category || ''} onChange={e => setNewVendor({...newVendor, category: e.target.value})} placeholder="e.g. Stationery" />
                         </div>
                         <div>
                             <label className="block text-sm font-medium text-slate-700 mb-1">Contact Person</label>
                             <input type="text" className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                 value={newVendor.contactPerson || ''} onChange={e => setNewVendor({...newVendor, contactPerson: e.target.value})} />
                         </div>
                         <div>
                             <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                             <input required type="email" className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                 value={newVendor.email || ''} onChange={e => setNewVendor({...newVendor, email: e.target.value})} />
                         </div>
                         <div>
                             <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                             <input required type="tel" className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                 value={newVendor.phone || ''} onChange={e => setNewVendor({...newVendor, phone: e.target.value})} />
                         </div>
                         <div className="col-span-2">
                             <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
                             <input type="text" className="w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                                 value={newVendor.address || ''} onChange={e => setNewVendor({...newVendor, address: e.target.value})} />
                         </div>
                     </div>
                     <button type="submit" className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-sm flex items-center justify-center gap-2 mt-4">
                         <Plus className="w-4 h-4" /> Add Vendor
                     </button>
                </form>
             </div>
         </div>
      )}

    </div>
  );
};

export default Inventory;
