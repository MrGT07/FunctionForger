import { useEffect } from 'react';
import './App.css';
import FileUpload from './components/FileUpload';

function App() {

  useEffect(() => {
    document.title = "Function Forger ⚡";
  }, []);

  return (
    <div className="App">
      <FileUpload />
    </div>
  )
}

export default App;
