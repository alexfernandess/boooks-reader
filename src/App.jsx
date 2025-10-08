import React, { useState } from "react";
import books from "../books.json"; // Load books data from the local JSON file
import "./App.css"; // Import the CSS file for styling

function App() {
  // State to store and manage the search input value
  const [search, setSearch] = useState("");

  // Filter books based on the search input
  // It checks title, author, and now the year
  const filteredBooks = books.filter(
    (b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase()) ||
      b.year.toString().includes(search)
  );

  return (
    // Main container for the application
    <div className="app-container">
      <h1 className="app-title">📚 Bookshelf Reader v3 - Clean UI</h1>

      {/* Search input field controlled by React state */}
      <input
        type="text"
        placeholder="Search by title, author, or year..." // Placeholder atualizado
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      {/* Display results in a clean table */}
      <table className="book-table"> {/* Corrigido de "books-table" para "book-table" para bater com o CSS */}
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Year</th>
          </tr>
        </thead>
        <tbody>
          {/* LÓGICA CORRIGIDA AQUI */}
          {filteredBooks.length > 0 ? (
            // If books are found, map over them and display each one
            filteredBooks.map((book, index) => (
              <tr key={index}>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.year}</td>
              </tr>
            ))
          ) : (
            // If no books are found, display the message row
            <tr>
              <td colSpan="3" className="no-results">
                No books found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;