import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const ViewQuestion = () => {

    const navigate = useNavigate()

    const [data, setData] = useState([])

    axios.get("http://localhost:8080/api/staff").then((e) => setData(e.data)).catch((err) => console.log(err))

    const redirectHome = (e) => {
        e.preventDefault()
        navigate("/home")
    }

    return (
        <div>
            <div className='d-flex justify-content-center align-items-center flex-column '>
                <p className='display-5 mt-5 mb-4'>Staff Dashboard</p>
                <table className='table container text-center mt-5'>
                    <thead className='table table-dark'>
                        <tr>
                            <th>Staff ID</th>
                            <th>Staff Name</th>
                            <th>Staff Age</th>
                            <th>Staff Number</th>
                        </tr>
                    </thead>
                    <tbody className='table table-light'>
                        {
                            data.map((ele, index) => {
                                return <tr key={index}>
                                    <td>{ele.staff_id}</td>
                                    <td>{ele.staff_name}</td>
                                    <td>{ele.staff_age}</td>
                                    <td>{ele.staff_number}</td>
                                </tr>
                            })
                        }
                    </tbody>
                </table>
                <button className='btn btn-dark' onClick={(e) => redirectHome(e)}>Home</button>
            </div>
            <footer className='position-absolute bottom-0 text-center' style={{width:"100vw"}}>
                <hr />
                <p>&copy; copy rights reserved by Staff Commitee 2026</p>
            </footer>
        </div>
    )
}

export default ViewQuestion