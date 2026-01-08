function StudentList() {
  const students = [
    { name: "Ram", marks: 45 },
    { name: "Priya", marks: 78 },
    { name: "John", marks: 60 },
    { name: "Anu", marks: 32 },
    { name: "Kumar", marks: 90 },
  ];

  return (
    <div>
      <h2>Student Marks List</h2>
      <ul>
        {students.map((student, index) => (
          <li
            key={index}
            style={{
              color: student.marks > 50 ? "green" : "black",
              fontWeight: student.marks > 50 ? "bold" : "normal",
            }}
          >
            {student.name} - {student.marks}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StudentList;
