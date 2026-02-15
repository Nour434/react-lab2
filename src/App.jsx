const courseTitle = "CS220 - Web Development";

function App() {
  const studentName = "NourSoltani";  
  const student = {
    name: "Nour Soltani",
    age: 21,
    track: "Computer Science"
    function sayHello() {
    return "Hello from my React app!";
  }
  };
  return (
    <div>
      <h1>Welcome to My First React Lab!</h1>
      <p>My name is {studentName}</p>
      <p>Welcome to {courseTitle}, {studentName}!</p>
      <p>{sayHello()}</p>


      <label htmlFor="search">Search:</label>
      <input type="text" id="search" />
      <h2>Student Information</h2>
      <p>Name: {student.name}</p>
      <p>Age: {student.age}</p>
      <p>Track: {student.track}</p>
    </div>
  );
}

export default App;
/*
REFLECTION QUESTIONS:

1. One thing I understand well in this lab:
   - I understand how to use curly braces {} to embed JavaScript variables and expressions in JSX
   
2. One thing that is still confusing:
   - I'm still getting used to when to define variables inside vs outside the component ( hope i get it right in the exam)

*/