import React from 'react'
import {Route,Routes,BrowserRouter} from 'react-router-dom'
import Home from './component/Home'
import Questions from './component/Questions'
import ViewQuestion from './component/ViewQuestion'
import AddSurvey from './component/AddSurvey'
import ViewSurvey from './component/ViewSurvey'


const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/survey' element={<AddSurvey/>}/>
          <Route path='/questions' element={<Questions/>}/>
          <Route path='/viewquestion' element={<ViewQuestion/>}/>
          <Route path='/viewsurvey' element={<ViewSurvey/>}/>
        </Routes>

      </BrowserRouter>
    </div>
  )
}

export default App