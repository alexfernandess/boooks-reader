import React, { useEffect, useState } from "react";
import books from "../books.json";

function App() {                                /*Dúvida ao definir o estado inicial com array*/
  const [bookList, setBookList] = useState([]);
  {
    
  }

  useEffect(() => {                               {/*Deixei de implementar o método, mas funcionou...*/}
    {

    }
    setBookList(books);
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h2>📚 Bookshelf Reader</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Year</th>
          </tr>
        </thead>
        <tbody>
          {bookList.map((book, index) => (
            <tr key={index}>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.year}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;