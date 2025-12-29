import React, { useState } from 'react';
import { BOOKS_DATA } from '../constants';
import { Book, Search, Filter, Plus, BookOpen } from 'lucide-react';

const Library: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredBooks = BOOKS_DATA.filter(b => 
      b.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      b.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Library Catalog</h1>
          <p className="text-slate-500">Manage books, issues, and returns.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Book
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-col sm:flex-row gap-4 items-center justify-between">
         <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
                type="text" 
                placeholder="Search by title, author, or ISBN..." 
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
         </div>
         <div className="flex gap-2">
             <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 font-medium">
                 <Filter className="w-4 h-4" /> Filters
             </button>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredBooks.map((book) => (
              <div key={book.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-col h-full hover:shadow-md transition-shadow">
                  <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                           <div className="p-2 bg-slate-100 rounded-lg">
                               <Book className="w-6 h-6 text-slate-600" />
                           </div>
                           <span className={`px-2 py-0.5 text-xs font-bold rounded-full 
                               ${book.status === 'Available' ? 'bg-green-100 text-green-700' :
                                 book.status === 'Issued' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
                               {book.status}
                           </span>
                      </div>
                      <h3 className="font-bold text-slate-800 line-clamp-2 min-h-[3rem]">{book.title}</h3>
                      <p className="text-sm text-slate-500 mb-1">by {book.author}</p>
                      <p className="text-xs text-slate-400 mb-4">{book.category} • {book.isbn}</p>
                  </div>
                  
                  {book.status === 'Issued' && (
                      <div className="mb-4 bg-amber-50 border border-amber-100 p-2 rounded text-xs text-amber-800">
                          Due: {book.dueDate}
                      </div>
                  )}

                  <div className="flex gap-2 pt-2 border-t border-slate-50">
                      <button className="flex-1 text-xs font-medium text-blue-600 py-1.5 hover:bg-blue-50 rounded">
                          Details
                      </button>
                      {book.status === 'Available' && (
                          <button className="flex-1 text-xs font-medium bg-slate-900 text-white py-1.5 rounded hover:bg-slate-800">
                              Issue
                          </button>
                      )}
                  </div>
              </div>
          ))}
      </div>
    </div>
  );
};

export default Library;
