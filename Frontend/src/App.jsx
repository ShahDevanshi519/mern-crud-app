import Add from './Add';
import Display from './Display'
import Edit from './Edit';
import './style.css';
import {BrowserRouter as Router,Routes,Route, Link} from 'react-router-dom';
function App(){
  return(<>
    <h1>Crud Operation!</h1>
    <Router>
      <div className="nav">
      <Link to="/add">Add Record</Link> | 
      <Link to="/display">Display</Link>
      </div>
      <Routes>
        {/* <Route path="/" element={<Add/>}></Route> */}
        <Route path="/add" element={<Add/>}></Route>
        <Route path="/display" element={<Display/>}></Route>
        <Route path="/edit/:id" element={<Edit/>}></Route>
      </Routes>
    </Router>
  </>)
}

export default App