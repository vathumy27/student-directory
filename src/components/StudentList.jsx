import { useState } from "react";
import StudentCard from "./StudentCard";

function StudentList({ students }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  let filtered = students.filter((s) => {
    if (filter === "active") return s.isActive;
    if (filter === "alumni") return !s.isActive;
    return true;
  });

  filtered = filtered.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="container">
      <h2>Student Directory</h2>
      <p>Showing {filtered.length} students</p>

      <div className="top-bar">
        <input
          type="text"
          placeholder="Search by name..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="filters">
          <button onClick={() => setFilter("all")}>All</button>
          <button onClick={() => setFilter("active")}>Enrolled</button>
          <button onClick={() => setFilter("alumni")}>Alumni</button>
        </div>
      </div>

      <div className="grid">
        {filtered.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
            selected={selectedId === student.id}
            onSelect={setSelectedId}
          />
        ))}
      </div>
    </div>
  );
}
export default  StudentList