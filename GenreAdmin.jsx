import React, { useState, useEffect } from 'react';
import { getGenres, createGenre } from '../services/api';

const GenreAdmin = () => {
  const [genres, setGenres] = useState([]);
  const [form, setForm] = useState({ name: '', description: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchGenres();
  }, []);

  const fetchGenres = async () => {
    try {
      const response = await getGenres();
      setGenres(response.data);
    } catch (error) {
      console.error('Error fetching genres:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createGenre(form);
      setForm({ name: '', description: '' });
      fetchGenres();  // Refresh list
    } catch (error) {
      console.error('Error creating genre:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', backgroundColor: '#f8f9fa' }}>
      <h2>Admin - Manage Genres</h2>
      <div style={{ display: 'flex', gap: '20px' }}>
        {/* Read Section */}
        <div style={{ flex: 1 }}>
          <h3>Genres List</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#007bff', color: 'white' }}>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>ID</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Name</th>
                <th style={{ padding: '10px', border: '1px solid #ddd' }}>Description</th>
              </tr>
            </thead>
            <tbody>
              {genres.map((genre) => (
                <tr key={genre.id}>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{genre.id}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{genre.name}</td>
                  <td style={{ padding: '10px', border: '1px solid #ddd' }}>{genre.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Create Section */}
        <div style={{ flex: 1 }}>
          <h3>Add New Genre</h3>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <input
              type="text"
              placeholder="Genre Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
            />
            <textarea
              placeholder="Description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px', height: '80px' }}
            />
            <button
              type="submit"
              disabled={loading}
              style={{ padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
              {loading ? 'Creating...' : 'Create Genre'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default GenreAdmin;