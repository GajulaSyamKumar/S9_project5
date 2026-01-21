import { Link , useLocation } from "react-router-dom"
import { useState } from "react";
import "../components/styles.css"

function Master() {
     const location = useLocation();
     const [message, setmessage] = useState("");
    return (
        <>
            <div className="head">
                <Link to="/" state={{course:message}}>Main</Link>
                <Link to="/home" state={{course:message}}>Home</Link>
                <Link to="/about" state={{course:message}}>About</Link>
                <Link to="/Contact" state={{course:message}}>Contact</Link>
                <br></br>
                <h1>This is the main page u know!!!!</h1>
            </div>
             <p>I'm belongs to ---{location.state?.course}</p>
              <div>
      <input
        type="text"
        placeholder="Enter Username"
        value={message}
        onChange={(e) => setmessage(e.target.value)}
      />
</div>
        </>
    )
}

export default Master