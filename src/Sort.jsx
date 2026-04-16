import React, { useEffect, useMemo, useState } from 'react';
import './App.css';
const Sort = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sortOrder, setSortOrder] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);

    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/users');

      const result = await res.json();
      setData(result);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  const SortedData = useMemo(() => {
    if (!sortOrder) return data;

    return [...data].sort((a, b) =>
      sortOrder === 'asc'
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );
  }, [data, sortOrder]);

  return (
    <>
      <h1> Sorting </h1>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            margin: '4px',
            gap: '8px',
          }}
        >
          <button
            style={{
              backgroundColor: 'blue',
              border: 'none',
              borderRadius: '1px',
              padding: '8px',
              width: '120px',
            }}
            onClick={() => setSortOrder('asc')}
          >
            {' '}
            Sort A–Z{' '}
          </button>
          <button
            style={{
              backgroundColor: 'red',
              border: 'none',
              borderRadius: '1px',
              padding: '8px',
              width: '120px',
            }}
            onClick={() => setSortOrder('decn')}
          >
            {' '}
            Sort Z-A{' '}
          </button>
        </div>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <table border="1" cellPadding="8">
            <thead>
              <tr>
                <th className="th">Sr No.</th>
                <th className="th">Name</th>
                <th className="th">Email</th>
              </tr>
            </thead>

            <tbody>
              {SortedData?.map((item, index) => (
                <tr key={item.id}>
                  <td className="td">{index + 1}</td>
                  <td className="td">{item.name}</td>
                  <td className="td">{item.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
};

export default Sort;
