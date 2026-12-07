
import { useState } from "react";
import Student from "./components/Student";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Alice", course: "Business IT" },
    { id: 2, name: "John", course: "Software Engineering" },
    { id: 3, name: "Sarah", course: "Computer Science" },
    { id: 4, name: "David", course: "Information Technology" }
  ]);

  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

  function addStudent() {
    if (name.trim() === "" || course.trim() === "") {
      alert("Please enter both name and course");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: name,
      course: course
    };

    setStudents([...students, newStudent]);

    setName("");
    setCourse("");
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-blue-600 mb-6">
        Student Management App
      </h1>

      <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <h2 className="text-xl font-semibold mb-4">Add a Student</h2>

        <input
          type="text"
          placeholder="Student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded mr-2 mb-2"
        />

        <input
          type="text"
          placeholder="Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          className="border p-2 rounded mr-2 mb-2"
        />

        <button
          onClick={addStudent}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Student
        </button>
      </div>
       <h2 className="text-xl font-semibold mb-4">
        Students ({students.length})
      </h2>

        {students.length > 0 ? (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           {students.map((student) => (
               <Student
                  key={student.id}
                 name={student.name}
                 course={student.course}
          />
          ))}
      </div>
      ) : (
          <p className="text-gray-500 text-lg">
                 No students found. Please add a student.
          </p>
   )}
    
    </div>
  );
}

export default App;
