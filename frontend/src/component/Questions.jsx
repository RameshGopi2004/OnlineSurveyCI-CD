import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Questions = () => {
    const navigate = useNavigate();
    let [data, setData] = useState(
        {

            question: "",
            optionA: "",
            optionB: "",
            optionC: "",
            optionD: "",
            answer: ""
        }
    );



    let handleChange = (e) => {
        setData(
            prev => ({ ...prev, [e.target.name]: e.target.value })
        );
        console.log(e.target.value)
        console.log(e.target.name)
    }




    const loginValidation = async (e) => {
        e.preventDefault()
        await axios.post("http://localhost:8080/api/question/add", data).then((e) => console.log(e.data)).catch((e) => console.log(e))
        navigate("/")
    }

    const redirectHome = (e) => {
        e.preventDefault()
        navigate("/")
    }

    return (
        <div>
            <div className='d-flex flex-column justify-content-center align-items-center'>
                <p className='display-5 mt-5'>Add Question and Answers for Survey</p>
                <form action="" onSubmit={(e) => loginValidation(e)} className='mt-5 gap-3 d-flex justify-content-center align-items-center flex-column'>
                    <input required type="text" placeholder='Enter Question' name='question' onChange={(e) => handleChange(e)} />
                    <input required type="text" placeholder='Enter option A' name='optionA' onChange={(e) => handleChange(e)} />
                    <input required type="text" placeholder='Enter option B' name='optionB' onChange={(e) => handleChange(e)} />
                    <input required type="text" placeholder='Enter option C' name='optionC' onChange={(e) => handleChange(e)} />
                    <input required type="text" placeholder='Enter option D' name='optionD' onChange={(e) => handleChange(e)} />
                    <input required type="text" placeholder='Enter answer' name='answer' onChange={(e) => handleChange(e)} />
                    <input className='btn btn-light mb-4' type="submit" />
                </form>
                <button className='btn btn-dark' onClick={(e) => redirectHome(e)}>Home</button>
            </div>
            <footer className='position-absolute bottom-0 text-center' style={{ width: "100vw" }}>
                <hr />
                <p>&copy; copy rights reserved by Commitee 2026</p>
            </footer>
        </div>
    )
}

export default Questions