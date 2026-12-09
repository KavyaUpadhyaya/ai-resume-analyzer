let students = [];

function addStudent(name, course, marks) {
  const student = {
    id: students.length + 1,
    name: name,
    course: course,
    marks: marks,
  };

  students.push(student);

  console.log("Student added successfully!");
}

function displayStudents() {
  if (students.length === 0) {
    console.log("No students available");
    return;
  }

  students.forEach((student) => {
    console.log("ID:", student.id);
    console.log("Name:", student.name);
    console.log("Course:", student.course);
    console.log("Marks:", student.marks);
    console.log("-------------------");
  });
}

function searchStudent(name) {
  const student = students.find(
    (s) => s.name.toLowerCase() === name.toLowerCase(),
  );

  if (student) {
    console.log("Student found:", student);
  } else {
    console.log("Student not found");
  }
}

function updateMarks(id, newMarks) {
  const student = students.find((s) => s.id === id);

  if (student) {
    student.marks = newMarks;
    console.log("Marks updated!");
  } else {
    console.log("Student not found");
  }
}

function calculateAverage(id) {
  const student = students.find((s) => s.id === id);

  if (student) {
    const total = student.marks.reduce((sum, mark) => sum + mark, 0);

    const average = total / student.marks.length;

    console.log("Average Marks:", average);
  } else {
    console.log("Student not found");
  }
}

addStudent("Kavya", "MCA", [85, 90, 80]);

addStudent("Rahul", "BCA", [70, 75, 80]);

displayStudents();

searchStudent("Kavya");

updateMarks(1, [95, 90, 85]);

calculateAverage(1);
