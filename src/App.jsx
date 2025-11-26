import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Login from './pages/Auth/Login'
import SignUp from './pages/Auth/SignUp'
import Dashboard from './pages/Home/Dashboard'
import EditResume from './pages/ResumeUpdate/Form/EditResume'
import LandingPage from './pages/ResumeUpdate/LandingPage'
import ThemeProvider from './context/ThemeContext'
import UserProvider from './context/UserContext'
import CreateResume from './components/CreateResume'
import ResumeTemplates from './pages/ResumeTemplates/ResumeTemplates'
import HtmlToPdf from './components/HtmlToPdf'


const App = () => {
  return (
    <> 
    <UserProvider> 
    <ThemeProvider>
      <Router>
        <Routes>
          {/* default route */}
          <Route path='/' element={<LandingPage/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/signUp' element={<SignUp/>}/>
          <Route path='/dashboard' element={<Dashboard/>}/>
          <Route path='/download' element={<HtmlToPdf/>}/>
          <Route path='/create-resume' element={<CreateResume/>}/>
          <Route path='/resume-templates' element={<ResumeTemplates/>}/>
          <Route path='/edit/:editId' element={<EditResume/>}/>
        </Routes>
      </Router>
      
      <Toaster toastOptions={{
        className:"",
        style:{
          fontSize:14,
        }
      }}/>
      </ThemeProvider>
      </UserProvider>
       </>
    
  )
}

export default App
