import React, { useEffect, useState } from 'react';

const App = () => {
  const [data, setData] = useState([]);
  const [currPage, setCurrPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch((err) => console.log(err));
  }, []);

  const startIndex = (currPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currItems = data.slice(startIndex, endIndex);

  const totalPages = Math.ceil(data.length / itemsPerPage);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrPage(page);
    }
  };

  return (
    <div>
      <h2>Products</h2>
      <ul>
        {currItems.map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>

      <div>
        <button
          onClick={() => goToPage(currPage - 1)}
          disabled={currPage === 1}
        >
          Prev
        </button>

        {[...Array(totalPages)].map((_, i) => (
          <button onClick={() => goToPage(i + 1)} disabled={currPage === i + 1}>
            {i + 1}
          </button>
        ))}

        <button
          onClick={() => goToPage(currPage + 1)}
          disabled={currPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
