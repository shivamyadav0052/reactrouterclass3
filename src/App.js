// import logo from './logo.svg';
import './App.css';
import { Routes } from 'react-router-dom';
import { Route } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Labs from './components/Labs';
import NotFound from './components/NotFound';
import Support from './components/Support';
import { NavLink } from 'react-router-dom';
import MainHeader from './components/MainHeader';
import MainHeader from './components/MainHeader';

function App() {
  return (
    <div className="App">
      <nav>
        <ul>
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
          <NavLink to="/support">Support</NavLink>
          </li>
          <li>
          <NavLink to="/about">About</NavLink>
          </li>
          <li>
          <NavLink to="/labs">Labs</NavLink>
          </li>
        </ul>
      </nav>





      <Routes>
        <Route path="/" element={<MainHeader/>}>
        {/* Default Routes */}
        <Route index element={<Home/>}/>
        <Route path="/support" element={<Support/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/labs" element={<Labs/>}/>
        <Route path="*" element={<NotFound/>}/>
        </Route>
      </Routes>
    </div>
  );
}

export default App;
