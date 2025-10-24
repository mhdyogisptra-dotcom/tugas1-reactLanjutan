import React, { useState, useEffect } from 'react';
import { getAuthors, createAuthor } from '../services/api';

const AuthorAdmin = () => {
  const [authors, setAuthors] = useState([]);
  const [form, setForm] = useState({ name: '', bio: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchAuthors();
  }, []);

  const fetchAuthors = async () => {
    try {
      const response = await getAuthors();
      setAuthors(response.data);
    } catch (error) {
      console.error('Error fetching authors:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createAuthor(form);
      setForm({ name: '', bio: '' });
      fetchAuthors();  // Refresh list
    } catch (error) {
      console.error('Error creating author:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', backgroundColor: '#f8f9fa' }}>
      <h2>Admin - Manage Authors</h2>
      <div style={{ display: 'flex', gap: '20px' }}>
        {/* Read Section */}
        <div style={{ flex: 1 }}>
          <h3>Authors List</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#007bff', color: 'white' }}>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>ID</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Name</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Bio</th>
              </tr>
            </thead>
            <tbody>
              {authors.map((author) => (
                <tr key={author.id}>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{author.id}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{author.name}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{author.bio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Create Section */}
        <div style={{ flex: 1 }}>
          <h3>Add New Author</h3>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <input
              type="text"
              placeholder="Author Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
            <textarea
              placeholder="Bio"
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px', height: '80px' }}
            />
            <button
              type="submit"
              disabled={loading}
              style={{ padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
              {loading ? 'Creating...' : 'Create Author'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AuthorAdmin;