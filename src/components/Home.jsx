import { Link } from "react-router-dom"
function Home(){


    return(
        <>
      
      <div className="head">
        <Link to="/">Main</Link> 
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <br></br>
        
        </div>
        <h1>This is home page</h1>   
        </>
    )
}


export default Home