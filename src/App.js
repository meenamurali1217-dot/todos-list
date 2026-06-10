import todo from './todo';
import './App.css';

function App() {
  return (
    <>  
    <h3>Welcome to the Todo List App</h3>
    <p>Here you can manage your tasks efficiently and stay organized.</p>
    <todo task="Learn React"/>
    <todo task="Build projects"/>
    <todo task="Get a job"/>
    </>
  );
}

export default App;
