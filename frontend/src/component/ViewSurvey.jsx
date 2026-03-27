import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

const ViewSurvey = () => {
    const navigate = useNavigate()
    const [survey, setSurvey] = useState([])
    let [id, setId] = useState()
    let [questions, setQuestions] = useState([])
    let [count,setCount]=useState(0);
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
    }

    useEffect(() => {
        axios.get("http://localhost:8080/api/survey").then((e) => setSurvey(e.data)).catch((e) => console.log(e))

    }, [count])


    const redirectSurvey = (e) => {
        e.preventDefault()
        navigate("/survey")
    }
    const redirectHome = (e) => {
        e.preventDefault()
        navigate("/")
    }

    const loginValidation = async (e) => {
        e.preventDefault()
        try {
            console.log(id);
            let res=await axios.post(`http://localhost:8080/api/question/add/${id}`, data).then((e) => console.log(e.data)).catch((e) => console.log(e))
            console.log(res);
            
            // alert("Data Added!")
            navigate("/viewsurvey")
            setCount(count+1)
        } catch (error) {
            console.log(error);
        }
    }

    let deleteSurvey = async (e, id) => {
        let resp = await axios.delete(`http://localhost:8080/api/survey/${id}`)
        if (resp.data == 'ok')
            // alert("Data Deleted!")
            console.log("Data deleted")
        else
            alert(resp.data)

        setCount(count+1)
    }
    return (
        <div>
            <p className='display-3 mt-4 text-capitalize text-center'>survey list</p>
            <table className='table container mt-5 text-center'>
                <thead className='table table-dark'>
                    <tr>
                        <th>Survey Id</th>
                        <th>Survey Name</th>
                        <th>Add Questions under these Surveys</th>
                        <th>View Questions</th>
                        <th>Delete Survey</th>
                    </tr>
                </thead>
                <tbody className='table table-light'>
                    {survey.map((ele, index) => {
                        return <tr key={index}>
                            <td>{ele.surveyId}</td>
                            <td>{ele.surveyName}</td>
                            <td><button name='addQuestionButton' id='addQuestionBtn' className='btn btn-primary' data-bs-toggle="modal" data-bs-target="#exampleModal" onClick={(e) => setId(ele.surveyId)} data-bs-whatever="@mdo">Add Questions</button></td>
                            <td> <button id='viewQuestionBtn' data-bs-toggle="modal" className='btn btn-primary ' data-bs-target="#summa" onClick={() => setQuestions(ele.questions)}>View Questions</button> </td>
                            <td><button id='deleteSurveyBtn' className='btn btn-danger' onClick={(e) => deleteSurvey(e, ele.surveyId)}>Delete Survey</button></td>
                        </tr>
                    })}
                </tbody>
            </table>
            <div className='d-flex justify-content-center align-items-center gap-2 flex-column'>
                <button id='redirectAddSurveyBtn' className='btn btn-outline-dark mt-5' onClick={(e) => redirectSurvey(e)}>Add Survey</button>
                <button id='redirectHome' className='btn btn-dark mt-5' onClick={(e) => redirectHome(e)}>Home</button>
            </div>
            {/* <footer className='position-absolute bottom-0 text-center' style={{ width: "100vw" }}>
                <hr />
                <p>&copy; copy rights reserved by Commitee 2026</p>
            </footer> */}


            {/* MODAL CODES FOR ADD THE QUESTIONS */}


            <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="exampleModalLabel">New message</h1>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <form onSubmit={(e) => loginValidation(e)}>
                                <div className="mb-3 d-flex flex-column gap-2">
                                    <label htmlFor="recipient-name" className="col-form-label">Enter Question and Options:</label>

                                    <input required id='questionBtn' className="form-control" type="text" placeholder='Enter Question' name='question' onChange={(e) => handleChange(e)} />
                                    <input required id='OptionAbtn' className="form-control" type="text" placeholder='Enter option A' name='optionA' onChange={(e) => handleChange(e)} />
                                    <input required id='OptionBbtn' className="form-control" type="text" placeholder='Enter option B' name='optionB' onChange={(e) => handleChange(e)} />
                                    <input required id='OptionCbtn' className="form-control" type="text" placeholder='Enter option C' name='optionC' onChange={(e) => handleChange(e)} />
                                    <input required id='OptionDbtn' className="form-control" type="text" placeholder='Enter option D' name='optionD' onChange={(e) => handleChange(e)} />
                                    <input required id='answer' className="form-control" type="text" placeholder='Enter answer' name='answer' onChange={(e) => handleChange(e)} />
                                    <button id='addQuestion' type="submit" className="btn btn-dark">Add Question</button>
                                    <button id='closeBtn' type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>





            <div className="modal fade modal-xl" id="summa" tabIndex="0" aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="exampleModalLabel">New message</h1>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <table className='table table-secondary'>
                                <thead>
                                    <tr>
                                        <th>Question ID</th>
                                        <th>Question</th>
                                        <th>Option A</th>
                                        <th>Option B</th>
                                        <th>Option C</th>
                                        <th>Option D</th>
                                        <th>Answer</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        (questions.length == 0) ? <tr><td colSpan={7} className='text-center'>Data Not Found</td></tr> : questions.map((q, i) => {
                                            return <tr key={i}>
                                                <td>{q.questionId}</td>
                                                <td>{q.question}</td>
                                                <td>{q.optionA}</td>
                                                <td>{q.optionB}</td>
                                                <td>{q.optionC}</td>
                                                <td>{q.optionD}</td>
                                                <td>{q.answer}</td>
                                            </tr>
                                        })
                                    }
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ViewSurvey