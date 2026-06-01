// Array of student objects
let students = [
    {
        name: "Shashank",
        marks: [85, 90, 78, 92]
    },
    {
        name: "Rahul",
        marks: [70, 75, 80, 65]
    },
    {
        name: "Anjali",
        marks: [95, 88, 92, 90]
    }
];

// Function to calculate average
function calculateAverage(marks) {
    let sum = 0;
    
    for (let i = 0; i < marks.length; i++) {
        sum += marks[i];
    }
    
    return sum / marks.length;
}

// Display results
for (let i = 0; i < students.length; i++) {
    let avg = calculateAverage(students[i].marks);
    
    console.log("Student Name: " + students[i].name);
    console.log("Average Marks: " + avg.toFixed(2));
    console.log("------------------------");
}