import { useState } from "react";
import "./App.css";
import EnhancedTable from "./EnhancedTable.jsx";
import Buttons from "./Buttons.jsx";
import AddForm from "./AddForm.jsx";
import { Routes, Route } from "react-router-dom";

function createData(id, name, image, cost, inventory, size) {
  return { id, name, image, cost, inventory, size };
}

const initialRows = [
  createData(
    1,
    "Luis Gonzalo Achig Carcelen",
    "https://cdn-icons-png.flaticon.com/512/1822/1822045.png",
    100,
    100,
    "M"
  ),
  createData(
    1,
    "Luis Gonzalo Achig Carcelen",
    "https://cdn-icons-png.flaticon.com/512/1822/1822045.png",
    100,
    100,
    "M"
  ),
  createData(
    1,
    "Luis Gonzalo Achig Carcelen",
    "https://cdn-icons-png.flaticon.com/512/1822/1822045.png",
    100,
    100,
    "M"
  ),
  createData(
    1,
    "Luis Gonzalo Achig Carcelen",
    "https://cdn-icons-png.flaticon.com/512/1822/1822045.png",
    100,
    100,
    "M"
  ),
  createData(
    1,
    "Luis Gonzalo Achig Carcelen",
    "https://cdn-icons-png.flaticon.com/512/1822/1822045.png",
    100,
    100,
    "M"
  ),
];

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [rows, setRows] = useState(initialRows);
  const [selected, setSelected] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);

  const handleDelete = () => {
    setRows((prev) => prev.filter((r) => !selected.includes(r.id)));
    setSelected([]);
  };

  const handleAdd = ({ name, age }) => {
    setRows((prev) => {
      const maxId = prev.length ? Math.max(...prev.map((r) => r.id)) : 0;
      return [...prev, { id: maxId + 1, name, age: Number(age) }];
    });
    setShowAddForm(false);
  };

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <EnhancedTable
              searchTerm={searchTerm}
              rows={rows}
              selected={selected}
              setSelected={setSelected}
            />
          }
        />
        <Route
          path=":name"
          element={
            <AddForm
              visible={showAddForm}
              onAdd={handleAdd}
              onClose={() => setShowAddForm(false)}
              inventory={r.inventory}
            />
          }
        />
      </Routes>
    </>
  );
}

export default App;
