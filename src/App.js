import './App.css';
import MyTask from './MyTask';
import { useState } from 'react';
import girl from './Images/girl.png'
function App() {
   const date = new Date();
   const showTime = date.getHours() 
        + ':' + date.getMinutes() 
        + ":" + date.getSeconds();
    const today = new Date().toLocaleDateString(); 
    const [isOn,setIson] = useState(true);
    const [search,setSearch] = useState("");
    return (
     <div className="d-flex justify-content-center align-items-center min-vh-100" style={{backgroundColor : "#B4E1EB"}}>
       <div
        className="card"
        style={{ width: "500px",  minHeight: "550px",
        border:"1px solid black" , backgroundColor: isOn ? "#43637E" : "#F5F5F5",}}
        >
        <div className="card-body">
          {/* Header */}
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h5
              className="card-title"
              style={{ color: isOn ? "white" : "black" }}
            >
              Hey Surabhi,
            </h5>

            <small style={{ color: isOn ? "white" : "black" }}>
              {today} {showTime}
            </small>
          </div>

          <div
            style={{
              width: "60px",
              height: "60px",
              borderRadius: "50%",
              overflow: "hidden",
            }}
          >
            <img
              src={girl}
              alt="Profile"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>
        </div>
            <div className="d-flex justify-content-end align-items-center">
              <span style={{ color: isOn ? "white" : "black", marginRight: "8px" }}>
                {isOn ? "Dark" : "Light"}
              </span>

              <div className="form-check form-switch">
                <input
                  className="form-check-input"
                  type="checkbox"
                  checked={isOn}
                  onChange={() => setIson(!isOn)}
                />
              </div>
            </div>
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search By Description"
                aria-label="Search"
                value={search}
                onChange={(e)=>setSearch(e.target.value)}
              />
             <MyTask isOn ={isOn} search ={search} />
          
        </div>
      </div>
      
    </div>
  );
}

export default App;
