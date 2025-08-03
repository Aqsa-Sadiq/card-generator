
const students = [
    { name: "Aqsa Sadiq", course: "Frontend Developer", roll_no: "10012" , age: "21" , email: "aqsa1@example.com", image: "https://plus.unsplash.com/premium_photo-1670282393309-70fd7f8eb1ef?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Z2lybHxlbnwwfHwwfHx8MA%3D%3D" },
    { name: "Ali Raza", course: "Backend Developer", roll_no: "10013" , age: "34" , email: "ali@example.com", image: "https://plus.unsplash.com/premium_photo-1682123717177-388b824ed5bc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjV8fGJveXN8ZW58MHx8MHx8fDA%3D" },
    { name: "Sara Khan", course: "UI/UX Designer", roll_no: "10014", age: "23" , email: "sara@example.com", image: "https://images.unsplash.com/photo-1665832102993-96040b1ecd65?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y3V0ZSUyMGdpcmxzfGVufDB8fDB8fHww" },
    { name: "Umer Farooq", course: "Full Stack Dev", roll_no: "12344" , age: "24" , email: "umer@example.com", image: "https://images.unsplash.com/photo-1620228922597-cca58f177310?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGJveXN8ZW58MHx8MHx8fDA%3D" },
    { name: "Areeba Malik", course: "Data Analyst", roll_no: "56789" , age: "21" , email: "areeba@example.com", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGN1dGUlMjBnaXJsc3xlbnwwfHwwfHx8MA%3D%3D" },
    { name: "Bilal Ahmed", course: "DevOps Engineer", roll_no: "65434" , age: "25" , email: "bilal@example.com", image: "https://plus.unsplash.com/premium_photo-1673735186578-1a6cd08b8100?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGJveXN8ZW58MHx8MHx8fDA%3D" },
    { name: "Fatima Zahra", course: "Software Tester", roll_no: "54356" , age: "18" , email: "fatima@example.com", image: "https://images.unsplash.com/photo-1568739253582-afa48fbcea47?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "Zain Mughal", course: "Cloud Specialist", roll_no: "23452" , age: "20" , email: "zain@example.com", image: "https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGJveXN8ZW58MHx8MHx8fDA%3D" },
    { name: "Hassan Tariq", course: "Python Developer", roll_no: "67559" , age: "22" , email: "hassan@example.com", image: "https://images.unsplash.com/photo-1559386484-97dfc0e15539?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGJveXN8ZW58MHx8MHx8fDA%3D" },
    { name: "Nida Irfan", course: "AI Engineer", roll_no: "76876" , age: "23" , email: "nida@example.com", image: "https://images.unsplash.com/photo-1541823709867-1b206113eafd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y3V0ZSUyMGdpcmxzfGVufDB8fDB8fHww" },
    { name: "Taha Siddiqui", course: "Cybersecurity Expert", roll_no: "76590" , email: "taha@example.com", image: "https://images.unsplash.com/photo-1602546005687-372f3c6455ed?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGJveXN8ZW58MHx8MHx8fDA%3D" },
    { name: "Rabia Imran", course: "Frontend Developer", roll_no: "765457" , age: "21" , email: "rabia@example.com", image: "https://images.unsplash.com/photo-1529680459049-bf0340fa0755?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGN1dGUlMjBnaXJsc3xlbnwwfHwwfHx8MA%3D%3D" },
    { name: "Usman Bashir", course: "Mobile App Dev", roll_no: "543566" , age:"24" , email: "usman@example.com", image: "https://images.unsplash.com/photo-1592046285097-6cdf4daf0d69?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Ym95c3xlbnwwfHwwfHx8MA%3D%3D" },
    { name: "Laiba Rehman", course: "React Developer", roll_no: "678942" , age: "19" , email: "laiba@example.com", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Z2lybHN8ZW58MHx8MHx8fDA%3D" },
    { name: "Waqas Mirza", course: "Technical Writer", roll_no: "67892" , age: "22" , email: "waqas@example.com", image: "https://plus.unsplash.com/premium_photo-1677231559666-53bed9be43ba?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Ym95c3xlbnwwfHwwfHx8MA%3D%3D" }
];

const outputDiv = document.getElementById("card-output");
const searchInput = document.getElementById("searchInput");

function displayCards(list) {
    outputDiv.innerHTML = "";
    if (list.length === 0) {
        outputDiv.innerHTML = `<p class="no-result">No students found.</p>`;
        return;
    }

    list.forEach(student => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
  <img src="${student.image}" alt="${student.name}">
  <h2>${student.name}</h2>
  <p><strong>Course:</strong> ${student.course}</p>
    <p><strong>Roll No:</strong> ${student.roll_no}</p>
    <p><strong>Age:</strong> ${student.age}</p>
  <p><strong>Email:</strong> ${student.email}</p>
`;
        outputDiv.appendChild(card);
    });
}

function searchStudents() {
    const query = searchInput.value.trim().toLowerCase();
    if (query === "") {
        displayCards(students);
        return;
    }

    const filtered = students.filter(student =>
    student.name.toLowerCase().includes(query) ||
    student.course.toLowerCase().includes(query)
);

    displayCards(filtered);
}


window.onload = function () {
    displayCards(students);
};
