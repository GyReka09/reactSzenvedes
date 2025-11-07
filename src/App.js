import logo from './logo.svg';
import './App.css';
import Jatekter from './components/Jatekter';
import {ElemContext} from './contexts/ElemContext.js';
import {useContext} from 'react';

function App() {
const {lista,lepes,allapot} = useContext(ElemContext)
  return (
    <div className="App">
      <header className="App-header">
        
        <h1>React TicTacToe</h1> 
            </header>
     <article>
      <Jatekter lista = {lista}/>
     </article>
 
    </div>
  );
}

export default App;
