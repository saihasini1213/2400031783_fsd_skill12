import React, { useState } from "react";
import AddStudent from "./AddStudent";
import StudentList from "./StudentList";

function App() {
  const [selected, setSelected] = useState(null);

  return (
    <div>
      <h1>Student Management System</h1>
      <AddStudent refresh={() => window.location.reload()} selected={selected} setSelected={setSelected} />
      <StudentList setSelected={setSelected} />
    </div>
  );
}

export default App;