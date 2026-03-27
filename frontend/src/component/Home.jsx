import React from 'react'
import { useNavigate } from 'react-router-dom'
const Home = () => {
    const navigate = useNavigate()


    const redirectViewQuestion = (e) => {
        e.preventDefault()
        navigate("/viewquestion")
    }
    const redirectQuestion = (e) => {
        e.preventDefault()
        navigate("/questions")
    }
    const redirectHome = (e) => {
        e.preventDefault()
        navigate("/")
    }
    const redirectSurvey = (e) => {
        e.preventDefault()
        navigate("/survey")
    }
    const redirectViewSurvey = (e) => {
        e.preventDefault()
        navigate("/viewsurvey")
    }
    return (
        <div>
            <div className='d-flex justify-content-center align-items-center flex-column gap-3'>
                <p className='display-5 mt-5 mb-5'>Home Interface</p>
                <button id='addbtn' className='btn btn-dark ' onClick={(e) => redirectSurvey(e)}>Add Survey</button>
                <button id='viewSurveyButton' className='btn btn-dark ' onClick={(e) => redirectViewSurvey(e)}>View Survey</button>
                {/* <button className='btn btn-dark ' onClick={(e) => redirectQuestion(e)}>Add Questions</button> */}
                {/* <button className='btn btn-dark mt-2' onClick={(e)=>redirectViewQuestion(e)}>View Questions</button> */}

            </div>
            <footer className='position-absolute bottom-0 text-center' style={{ width: "100vw" }}>
                <hr />
                <p>&copy; copy rights reserved by Commitee 2026</p>
            </footer>
        </div>
    )
}

export default Home