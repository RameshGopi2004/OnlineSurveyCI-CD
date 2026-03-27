
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'


const AddSurvey = () => {

    const navigate = useNavigate();
    let [survey, setSurvey] = useState(
        {
            "surveyName": ""
        }
    );



    let handleChange = (e) => {
        setSurvey(
            prev => ({ ...prev, [e.target.name]: e.target.value })
        );
    }
    const redirectHome = (e) => {
        e.preventDefault()
        navigate("/")
    }
    const redirectViewSurvey = (e) => {
        e.preventDefault()
        navigate("/viewsurvey")
    }


    const loginValidation = async (e) => {
        e.preventDefault()
        await axios.post("http://localhost:8080/api/survey", survey).then((e) => console.log(e.data)).catch((e) => console.log(e))
        navigate("/viewsurvey")
    }

    return (
        <div>
            <div className='d-flex justify-content-center align-items-center flex-column gap-4'>
                <p className='display-3 mt-5'>Add survey</p>
                <form data-testid="add-survey-form" action="" onSubmit={(e) => loginValidation(e)}>
                    <input className='input' name='surveyName' type="text" onChange={(e) => handleChange(e)} placeholder='Enter survey name' />
                    <input name="submitButton" type="submit" className='btn btn-light' />
                </form>
                <button id='viewSurveybtn' className='btn btn-dark' onClick={(e)=>redirectViewSurvey(e)}>View Survey</button>
                <button id='Homebtn' className='btn btn-dark' onClick={(e)=>redirectHome(e)}>Home</button>
            </div>
            <footer className='position-absolute bottom-0 text-center' style={{ width: "100vw" }}>
                <hr />
                <p>&copy; copy rights reserved by Commitee 2026</p>
            </footer>
        </div>
    )
}

export default AddSurvey