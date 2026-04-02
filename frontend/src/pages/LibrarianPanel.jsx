import { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE = 'http://localhost:8080/api';

function LibrarianPanel() {
    const [books, setBooks] = useState([]);
    const [categories, setCategories] = useState([]);
    const [newBook, setNewBook] = useState({ title: '', author: '', description: '', categoryId: '', referenceLink: '' });

    useEffect(() => {
        fetchBooks();
        fetchCategories();
    }, []);

    const fetchBooks = async () => {
        const res = await axios.get(`${API_BASE}/books`);
        setBooks(res.data);
    };

    const fetchCategories = async () => {
        const res = await axios.get(`${API_BASE}/categories`);
        setCategories(res.data);
    };

    const handleAddBook = async (e) => {
        e.preventDefault();
        try {
            const token = JSON.parse(localStorage.getItem('user'))?.accessToken;
            const config = { headers: { Authorization: `Bearer ${token}` } };

            await axios.post(`${API_BASE}/books/category/${newBook.categoryId}`, newBook, config);
            alert('Book added!');
            fetchBooks();
            setNewBook({ title: '', author: '', description: '', categoryId: '', referenceLink: '' });
        } catch (error) {
            alert('Failed to add book');
        }
    };

    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            <h1 className="text-3xl font-bold mb-8">Librarian Dashboard</h1>

            <div className="mb-8 bg-white p-6 rounded-lg shadow">
                <h2 className="text-xl font-bold mb-4">Add New Book</h2>
                <form onSubmit={handleAddBook} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                        className="border p-2 rounded"
                        placeholder="Title"
                        value={newBook.title}
                        onChange={e => setNewBook({ ...newBook, title: e.target.value })}
                        required
                    />
                    <input
                        className="border p-2 rounded"
                        placeholder="Author"
                        value={newBook.author}
                        onChange={e => setNewBook({ ...newBook, author: e.target.value })}
                        required
                    />
                    <select
                        className="border p-2 rounded"
                        value={newBook.categoryId}
                        onChange={e => setNewBook({ ...newBook, categoryId: e.target.value })}
                        required
                    >
                        <option value="">Select Category</option>
                        {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                    <input
                        className="border p-2 rounded"
                        placeholder="Reference Link (PDF/URL)"
                        value={newBook.referenceLink}
                        onChange={e => setNewBook({ ...newBook, referenceLink: e.target.value })}
                    />
                    <textarea
                        className="border p-2 rounded md:col-span-2"
                        placeholder="Description"
                        value={newBook.description}
                        onChange={e => setNewBook({ ...newBook, description: e.target.value })}
                    />
                    <button type="submit" className="bg-green-600 text-white p-2 rounded hover:bg-green-700">Add Book</button>
                </form>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-xl font-bold mb-4">Book Repository ({books.length})</h2>
                <ul>
                    {books.map(b => (
                        <li key={b.id} className="border-b py-2 flex justify-between">
                            <span><strong>{b.title}</strong> by {b.author}</span>
                            <span className="text-sm text-gray-500">{b.category?.name}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default LibrarianPanel;
