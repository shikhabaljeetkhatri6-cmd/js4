import { useState } from "react";
import "./index.css";

export default function App() {

  // LOGIN STATES
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // PAGE STATE
  const [page, setPage] = useState("dashboard");

  // LOGIN FUNCTION
  const handleLogin = () => {
    if (email === "student@gmail.com" && password === "1234") {
      setIsLoggedIn(true);
    } else {
      alert("Invalid Email or Password");
    }
  };

  // MARKS DATA
  const marks = [
    { subject: "Math", score: 40 },
    { subject: "DSA", score: 35 },
    { subject: "Cloud", score: 38 },
    { subject: "Frontend", score: 36 },
  ];

  // LOGIN PAGE
  if (!isLoggedIn) {
    return (
      <div className="login-container">

        <div className="login-box">
          <h1>🎓 StudentPro</h1>
          <p>Student Dashboard Login</p>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={handleLogin}>
            Login
          </button>

          <div className="login-info">
            <p>hint:student</p>
            
          </div>
        </div>

      </div>
    );
  }

  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">

        <h2 className="logo">🎓 StudentPro</h2>

        <ul>
          <li onClick={() => setPage("dashboard")}>🏠 Dashboard</li>
          <li onClick={() => setPage("attendance")}>📅 Attendance</li>
          <li onClick={() => setPage("performance")}>📊 Performance</li>
          <li onClick={() => setPage("schedule")}>📅 Schedule</li>
          <li onClick={() => setPage("notices")}>📢 Notices</li>
          <li onClick={() => setPage("marks")}>📊 Marks</li>
          <li onClick={() => setPage("subjects")}>📘 Subjects</li>
          <li onClick={() => setPage("profile")}>👤 Profile</li>

          {/* LOGOUT */}
          <li
            className="logout-btn"
            onClick={() => setIsLoggedIn(false)}
          >
            🚪 Logout
          </li>
        </ul>

      </aside>

      {/* Main */}
      <main className="main">

        {/* DASHBOARD */}
        {page === "dashboard" && (
          <>
            <h1>Dashboard</h1>

            <div className="cards">
              <div className="card">📊 CGPA <h2>9.25</h2></div>
              <div className="card">📅 Attendance <h2>94%</h2></div>
              <div className="card">📘 Subjects <h2>6</h2></div>
              <div className="card">📝 Assignments <h2>4 Pending</h2></div>
              <div className="card">📢 Notices <h2>5 New</h2></div>
              <div className="card">📅 Exams <h2>2 Upcoming</h2></div>
            </div>
          </>
        )}

        {/* PERFORMANCE */}
        {page === "performance" && (
          <div>
            <h2>Performance Overview</h2>

            <div className="performance-grid">
              {[
                { name: "Data Structure", percent: 80 },
                { name: "Cloud Computing", percent: 90 },
                { name: "Mathematics", percent: 85 },
                { name: "Frontend", percent: 75 },
                { name: "Design Thinking", percent: 88 },
                { name: "Drawing", percent: 92 }
              ].map((item, i) => (
                <div className="performance-card" key={i}>

                  <h3>{item.name}</h3>

                  <div className="circle">
                    <span>{item.percent}%</span>
                  </div>

                  <div className="bar">
                    <span style={{ width: `${item.percent}%` }}></span>
                  </div>

                </div>
              ))}
            </div>
          </div>
        )}

        {/* SCHEDULE */}
        {page === "schedule" && (
          <div>
            <h2>📅 Weekly Schedule</h2>

            <div className="schedule-grid">
              {[
                {
                  day: "Monday",
                  classes: [
                    { subject: "Data Structure", time: "9:00 - 10:00" },
                    { subject: "Mathematics", time: "10:15 - 11:15" },
                    { subject: "Lab", time: "12:00 - 2:00" }
                  ]
                },
                {
                  day: "Tuesday",
                  classes: [
                    { subject: "Cloud Computing", time: "9:00 - 10:00" },
                    { subject: "Frontend", time: "10:15 - 11:15" },
                    { subject: "Drawing", time: "12:00 - 1:00" }
                  ]
                },
                {
                  day: "Wednesday",
                  classes: [
                    { subject: "Mathematics", time: "9:00 - 10:00" },
                    { subject: "Design Thinking", time: "10:15 - 11:15" },
                  ]
                },
                {
                  day: "Thursday",
                  classes: [
                    { subject: "Frontend", time: "9:00 - 10:00" },
                    { subject: "Cloud Computing", time: "10:15 - 11:15" },
                    { subject: "Lab", time: "12:00 - 1:00" }
                  ]
                },
                {
                  day: "Friday",
                  classes: [
                    { subject: "Data Structure", time: "9:00 - 10:00" },
                    { subject: "Drawing", time: "12:00 - 1:00" }
                  ]
                },
                {
                  day: "Tuesday",
                  classes: [
                    { subject: "Project Work", time: "10:00 - 1:00" },
                  ]
                },

              ].map((day, i) => (
                <div className="day-card" key={i}>

                  <h3>{day.day}</h3>

                  {day.classes.map((cls, index) => (
                    <div className="class-box" key={index}>
                      <p className="subject">{cls.subject}</p>
                      <span className="time">{cls.time}</span>
                    </div>
                  ))}

                </div>
              ))}
            </div>
          </div>
        )}

        {/* NOTICES */}
        {page === "notices" && (
          <div >
            <h2>Latest Notices</h2>
            <div className="notices-container">
              {[
                { title: "End semester exams",
                  desc: "Exam will start from 15 May. Prepare accordingly.",
                  type: "important",
                  date: "10 May", 
                },
                { title: "AI Assignment submission deadline",
                  desc: "Submit your AI assignment by the deadline.",
                  type: "warning",
                  date: "12 May", 
                },
                { title: "Lab Viva",
                  desc: "Lab viva will be conducted this week.",
                  type: "info",
                  date: "11 May", 
                },
                { title: "Hackathon event",
                  desc: "Register for collage hackathon before deadline.",
                  type: "success",
                  date: "14 May", 
                },
              ].map((notice, i) => (
                <div className={`notice ${notice.type}`} key={i}>
                  <div className="notice-header">
                    <h3>{notice.title}</h3>
                    <p>{notice.desc}</p>
                    <span className="date">{notice.date}</span>
                  </div>
                  <p>{notice.desc}</p>
                  <span className="tag">{notice.type}</span>
                </div>
                
              ))}
          </div>
          </div>
        )}
        

        {/* MARKS */}
        {page === "marks" && (
          <div className="card big">

            <h2>Marks Table</h2>

            <table>
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>Marks</th>
                </tr>
              </thead>

              <tbody>
                {marks.map((m, i) => (
                  <tr key={i}>
                    <td>{m.subject}</td>
                    <td>{m.score}</td>
                  </tr>
                ))}
              </tbody>
            </table>

          </div>
        )}

        {/* SUBJECTS */}
        {page === "subjects" && (
          <div className="card big">
            <h2>Subjects</h2>
            <div className="subjects-grid">
              {[
                { name: "Mathematics", code: "MATH101", progress:85, teacher:"Mrs. Neha" },
                { name: "Cloud Computing", code: "CLOUD101", progress:90, teacher:"Mr. Anurag"},
                { name: "Data Structures", code: "DS101", progress:80, teacher:"Mr. Vishal" },
                { name: "Frontend Development", code: "FE101", progress:75, teacher:"Mr. Vishwakarma gyan" },
                { name: "Design Thinking", code: "DT101", progress:88, teacher:"Mr. Saurav" },
                { name: "Drawing", code: "DRAW101", progress:92, teacher:"Mr. Sahil" },
              ].map((subject, i) => (
                <div className="subject-card" key={i}>
                  <h3>{subject.name}</h3>
                  <p>{subject.code}</p>
                  <p>Progress: {subject.progress}%</p>
                  <p>Teacher: {subject.teacher}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/*attendance */}
        {page === "attendance" && (
          <div>
            <h2>Attendance Details</h2>
            <div className="card">
                <h2>Mathematics</h2>
                <p>Total Lectures: 35</p>
                <p>Attended Lectures: 32</p>
                <p>Percentage: 91%</p>
                <p style={{marginBottom:"20px"}}></p>
                <h3>Assignment</h3>
                <p>Total Assignments: 5</p>
                <p>Completed: 4</p>
                <p>Pending: 1</p>
              </div>
            <div className="card">
                <h2>Cloud Computing</h2>
                <p>Total Lectures: 35</p>
                <p>Attended Lectures: 32</p>
                <p>Percentage: 91%</p>
                <p style={{marginBottom:"20px"}}></p>
                <h3>Assignment</h3>
                <p>Total Assignments: 10</p>
                <p>Completed: 10</p>
                <p>Pending: 0</p>
              </div>
            <div className="card">
                <h2>Data Structures</h2>
                <p>Total Lectures: 30</p>
                <p>Attended Lectures: 27</p>
                <p>Percentage: 90%</p>
                <p style={{marginBottom:"20px"}}></p>
                <h3>Assignment</h3>
                <p>Total Assignments: 2</p>
                <p>Completed: 2</p>
                <p>Pending: 0</p>
              </div>
            <div className="card">
                <h2>Frontend Development</h2>
                <p>Total Lectures: 28</p>
                <p>Attended Lectures: 26</p>
                <p>Percentage: 93%</p>
                <p style={{marginBottom:"20px"}}></p>
                <h3>Assignment</h3>
                <p>Total Assignments: 8</p>
                <p>Completed: 6</p>
                <p>Pending: 2</p>
              </div>
            <div className="card">
                <h2>Design Thinking</h2>
                <p>Total Lectures: 32</p>
                <p>Attended Lectures: 29</p>
                <p>Percentage: 91%</p>
                <p style={{marginBottom:"20px"}}></p>
                <h3>Assignment</h3>
                <p>Total Assignments: 5</p>
                <p>Completed: 5</p>
                <p>Pending: 0</p>
              </div>
            <div className="card">
                <h2>Drawing</h2>
                <p>Total Lectures: 38</p>
                <p>Attended Lectures: 38</p>
                <p>Percentage: 100%</p>
                <p style={{marginBottom:"20px"}}></p>
                <h3>Assignment</h3>
                <p>Total Assignments: 5</p>
                <p>Completed: 5</p>
                <p>Pending: 0</p>
              </div>
          </div>
        )}

        {/* PROFILE */}
        {page === "profile" && (
          <div className="profile-container">

            <div className="profile-header">

              <div className="profile-info">
                <img
                  src="https://i.pravatar.cc/150?img=5"
                  alt="profile"
                />

                <h2>Shikha</h2>
                <p>BCA - AI & DS | Semester 2</p>
              </div>

            </div>
            <div className="profile-grid">
              <div className="profile-card">
                <h3>Personal Details</h3>
                <p><strong>Email:</strong> shikha@example.com</p>
                <p><strong>Phone:</strong> 123-456-7890</p>
                <p><strong>Location:</strong> XYZ</p>
              </div>
              <div className="profile-card">
                <h3>Academic Details</h3>
                <p><strong>Course:</strong> BCA - AI & DS</p>
                <p><strong>Semester:</strong> 2</p>
                <p><strong>CGPA:</strong> 9.25</p>
                <p><strong>Roll Number:</strong> 123456</p>
              </div>
              <div className="profile-card full">
                <h3>Skills</h3>
                <p>React</p>
                <div className="progress"><span style={{ width: "80%" }}></span></div>
                <p>JavaScript</p>
                <div className="progress"><span style={{ width: "85%" }}></span></div>
                <p>Python</p>
                <div className="progress"><span style={{ width: "90%" }}></span></div>
                <p>DSA</p>
                <div className="progress"><span style={{ width: "80%" }}></span></div>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}