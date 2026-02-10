import { useState } from "react";

import { Table } from "react-bootstrap";
const books = [
  {
    id: "b-1",
    title: "Clean Code",
    author: "Robert C. Martin",
    status: "AVAILABLE",
  },
  {
    id: "b-2",
    title: "You Don’t Know JS Yet",
    author: "Kyle Simpson",
    status: "AVAILABLE",
  },
  {
    id: "b-3",
    title: "JavaScript: The Good Parts",
    author: "Douglas Crockford",
    status: "BORROWED",
  },
  {
    id: "b-4",
    title: "Design Patterns",
    author: "Erich Gamma",
    status: "AVAILABLE",
  },
  {
    id: "b-5",
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt",
    status: "AVAILABLE",
  },
  {
    id: "b-6",
    title: "Refactoring",
    author: "Martin Fowler",
    status: "BORROWED",
  },
  {
    id: "b-7",
    title: "Eloquent JavaScript",
    author: "Marijn Haverbeke",
    status: "AVAILABLE",
  },
  {
    id: "b-8",
    title: "Effective JavaScript",
    author: "David Herman",
    status: "AVAILABLE",
  },
  {
    id: "b-9",
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen",
    status: "BORROWED",
  },
  {
    id: "b-10",
    title: "System Design Interview",
    author: "Alex Xu",
    status: "AVAILABLE",
  },
];

const BooksPage = () => {
    const [searchInput, setSearchInput] = useState({
        category: "title",
        query: "",
    });
    
    const handleSearch = (e) => {
        const { name, value } = e.target;
        setSearchInput((prev) => ({ ...prev, [name]: value }));
    };

    const filterBook = books.filter((book) => {
        const field = book[searchInput.category];
        if (!field) return false;

        return field
            .toString()
            .toLowerCase()
            .includes(searchInput.query.toLocaleLowerCase());
    });
    return (
        <>
            <section>
                <section>
                  <h3>Book Search</h3>
                    <div >
                        <form className=" d-flex bg-dark">
                            <select
                                name="category"
                                value={searchInput.category}
                                onChange={handleSearch}
                            >
                                <option> Select Category</option>
                                <option value="id">Id</option>
                                <option value="title">Title</option>
                                <option value="author">Author</option>
                                <option value="status">status</option>
                            </select>

                            <input
                                name="query"
                                className=" flex-grow-1"
                                type="search"
                                placeholder="Search by name"
                                value={searchInput.query}
                                onChange={handleSearch}
                            />
                        </form>
                    </div>
                </section>
                <section className=" my-3 p-2 border-5 border-black">
                    <Table striped bordered hover responsive size="sm">
                        <thead>
                            <tr>
                                <th>Book id</th>
                                <th>Name</th>
                                <th>Author</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filterBook.map((book) => (
                                <tr key={book.id}>
                                    <td>{book.id}</td>
                                    <td>{book.title}</td>
                                    <td>{book.author}</td>
                                    <td className={book.status==='AVAILABLE'? 'bg-success':'bg-danger'}>{book.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </section>
            </section>
        </>
    );
};

export default BooksPage;
