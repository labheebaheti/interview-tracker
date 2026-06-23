import { useEffect, useState } from "react";
import ProblemForm from "./components/ProblemForm";
import ProblemList from "./components/ProblemList";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App(){
  const[problems,setProblems] = useState([]);
  const[topics,setTopics] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const totalProblems = problems.length;

  const solvedCount = problems.filter((problem)=>problem.status === "Solved").length;

  const progressPercent =
  totalProblems === 0
    ? 0
    : Math.round((solvedCount / totalProblems) * 100);

  const attemptedCount = problems.filter((problem)=>problem.status === "Attempted").length;

  const notStartedCount = problems.filter((problem)=>problem.status === "Not Started").length;

  const [form,setForm] = useState({
    title : "",
    difficulty : "",
    status : "",
    topic : ""
  });

  const handleChange = (e) =>{
    setForm({...form, [e.target.name] : e.target.value })
  };

  useEffect(()=>{
   fetch("http://localhost:8000/problems")
   .then((res)=>res.json())
   .then((data)=>setProblems(data))
   .catch((err)=>console.log(err));

   fetch("http://localhost:8000/topics")
  .then((res) => res.json())
  .then((data) => setTopics(data));

  },[]);

  const addProblem = () =>{
    fetch("http://localhost:8000/problems",{
      method:"POST",
      headers:{
        "Content-Type": "application/json"
      },
      body:JSON.stringify(form)
    })
    .then((res)=>res.json())
    .then(()=>{
      //refresh list
      fetch("http://localhost:8000/problems")
      .then((res)=>res.json())
      .then((data)=>setProblems(data));
      setForm({
        title:"",
        difficulty:"",
        status:"",
        topic:""
      })
    })
  }


  const deleteProblem = (id)=>{
    fetch(`http://localhost:8000/problems/${id}`,{
      method:"DELETE"
    })
    .then(()=>{
      setProblems(prev => prev.filter((problem)=> problem.id !== id))
    })
  }

  const updateStatus = (id, currentStatus) => {
  let nextStatus;

  if (currentStatus === "Not Started") {
    nextStatus = "Attempted";
  } else if (currentStatus === "Attempted") {
    nextStatus = "Solved";
  } else {
    nextStatus = "Not Started";
  }

  fetch(`http://localhost:8000/problems/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      status: nextStatus,
    }),
  })
    .then((res) => res.json())
    .then(() => {
      setProblems(
        problems.map((problem) =>
          problem.id === id
            ? { ...problem, status: nextStatus }
            : problem
        )
      );
    });
};

const filteredProblems = problems.filter((problem) =>
  problem.title.toLowerCase().includes(searchTerm.toLowerCase())
);

  return (
  <div className="app">
    <h1 className="app-title">
      Interview Tracker
    </h1>

    <Dashboard
      total={totalProblems}
      solved={solvedCount}
      attempted={attemptedCount}
      notStarted={notStartedCount}
    />

    <div className="progress-container">
  <div className="progress-text">
    Solved: {solvedCount} / {totalProblems} ({progressPercent}%)
  </div>

  <div className="progress-bar">
    <div
      className="progress-fill"
      style={{ width: `${progressPercent}%` }}
    ></div>
  </div>
</div>

    <ProblemForm
      form={form}
      handleChange={handleChange}
      addProblem={addProblem}
    />

<div className="search-container">
  <input
    type="text"
    placeholder="Search by title..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    className="search-input"
  />
</div>

    <ProblemList
      problems={filteredProblems}
      deleteProblem={deleteProblem}
      updateStatus={updateStatus}
    />
  </div>
);
}

export default App;