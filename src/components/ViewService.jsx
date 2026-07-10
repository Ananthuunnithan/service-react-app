import React, { useEffect, useState } from 'react'
import NavBar from './NavBar'
import axios from 'axios'

const ViewService = () => {
    const [data, changeData] = useState([])

    const fetchData = () => {
        axios.get("https://raw.githubusercontent.com/anishpdm/demo-json-api/main/service_requests.json").then(
            (response) => {
                changeData(response.data)
            }
        ).catch()
    }
    useEffect(
        () => {
            fetchData()
        }, []
    )
    return (
        <div>
            <NavBar />
            <table class="table">
                <thead>
                    <tr>
                        <th scope="col">Service Id</th>
                        <th scope="col">Owner Name</th>
                        <th scope="col">Vehicle No</th>
                        <th scope="col">Brand</th>
                        <th scope="col">Model</th>
                        <th scope="col">Service Type</th>
                        <th scope="col">Advisor</th>
                        <th scope="col">Status</th>
                        <th scope="col">Mobile</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map(
                        (value, index) => {
                            return (
                                <tr>
                                    <th scope="row">{value.serviceId}</th>
                                    <td>{value.ownerName}</td>
                                    <td>{value.vehicleNo}</td>
                                    <td>{value.brand}</td>
                                    <td>{value.model}</td>
                                    <td>{value.serviceType}</td>
                                    <td>{value.advisor}</td>
                                    <td>{value.status}</td>
                                    <td>{value.mobile}</td>
                                </tr>
                            )
                        }
                    )}


                </tbody>
            </table>

        </div>
    )
}

export default ViewService