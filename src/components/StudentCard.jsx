 function StudentCard({ student, onSelect, selected }) {
  return (
    <div className={`card ${selected ? "selected" : ""}`}>
      
      <span className={student.isActive ? "badge active" : "badge alumni"}>
        {student.isActive ? "Enrolled" : "Alumni"}
      </span>

      <h3>{student.name}</h3>
      <p>Age: {student.age}</p>
      <p>Course: {student.course}</p>
      <p>Student ID: #{student.id}</p>

      <button onClick={() => onSelect(student.id)}>Select</button>
    </div>
  );
}
export default StudentCard