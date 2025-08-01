//styles
import './App.css'
//components
import FirstComponent from './components/FirstComponents';
import MyComponent from './components/MyComponent';
import TemplateExpressions from './components/TemplateExpressions';
import Events from './components/Events';
import Challenge from './components/Challenge';

function App() {
  return (
    <div>
      <FirstComponent></FirstComponent>
      <TemplateExpressions/>
      <MyComponent/>
      <Events/>
      <Challenge/>

    </div>
  )
}

export default App
