import "./App.css";
  const users = [
  {
    "id": 1,
    "name": "Anna",
    "age": 28,
    "skills": ["JavaScript", "HTML", "CSS"],
    "projects": [
      { "title": "Website Redesign", "year": 2023 },
      { "title": "E-commerce App", "year": 2024 }
    ]
  },
  {
    "id": 2,
    "name": "Marek",
    "age": 34,
    "skills": ["C++", "Python"],
    "projects": [
      { "title": "Data Analyzer", "year": 2022 },
      { "title": "Game Engine", "year": 2025 }
    ]
  },
  {
    "id": 3,
    "name": "Kasia",
    "age": 25,
    "skills": ["UI/UX", "Figma", "Illustrator"],
    "projects": [
      { "title": "Mobile App Design", "year": 2024 }
    ]
  },
  {
    "id": 4,
    "name": "Tomasz",
    "age": 41,
    "skills": ["Java", "Spring", "SQL"],
    "projects": [
      { "title": "Banking API", "year": 2021 },
      { "title": "Payment System", "year": 2023 }
    ]
  },
  {
    "id": 5,
    "name": "Olga",
    "age": 30,
    "skills": ["Python", "Machine Learning", "Pandas"],
    "projects": [
      { "title": "Sales Predictor", "year": 2024 },
      { "title": "Recommendation Engine", "year": 2025 }
    ]
  },
  {
    "id": 6,
    "name": "Piotr",
    "age": 27,
    "skills": ["C#", ".NET", "Azure"],
    "projects": [
      { "title": "Inventory System", "year": 2022 },
      { "title": "Cloud Migration", "year": 2024 }
    ]
  }
];

const usersList=users.map(user => (    
          (<div key={user.id}>
            <h3>{user.name}</h3>
            <p>Age: {user.age}</p>
            <p>Skills: {user.skills.map(skill => (<p>{skill}</p>))}</p>
            <p>Projects: {user.projects.map(project => (<p>{project.title}, {project.year}</p>))}</p>

          </div>)
        ))
function App() {

  return (
    <div className="container">
      <div className="box">
        <h1>Lista użytkowników</h1>
           {usersList}
      </div>
    </div>
  );
}
//metoda map nie zmienia oryginalnej tablicy, zwraca zmodyfikowana tablice
export default App;