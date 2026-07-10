import React from 'react'
import NavBar from './NavBar'

const RegService = () => {
    return (
        <div>
            <NavBar />
            <div className="container mt-4 mb-4">
                <div className="row">
                    <div className="col col-12">

                        <div className="row g-4">
                            <div className="col col-12 col-sm-6 col-md-4">

                                <label htmlFor="" className="form-label">Service Id</label>
                                <input type="text" className="form-control" />

                            </div>
                            <div className="col col-12 col-sm-6 col-md-4">

                                <label htmlFor="" className="form-label">Owner Name</label>
                                <input type="text" className="form-control" />

                            </div>
                            <div className="col col-12 col-sm-6 col-md-4">

                                <label htmlFor="" className="form-label">Vehicle Number</label>
                                <input type="text" className="form-control" />

                            </div>
                            <div className="col col-12 col-sm-6 col-md-4">

                                <label htmlFor="" className="form-label">Vehicle Model</label>
                                <input type="text" className="form-control" />

                            </div>
                            <div className="col col-12 col-sm-6 col-md-4">

                                <label htmlFor="" className="form-label">Vehicle Brand</label>
                                <input type="text" className="form-control" />

                            </div>
                            <div className="col col-12 col-sm-6 col-md-4">

                                <label htmlFor="" className="form-label">Mobile Number</label>
                                <input type="tel" className="form-control" />

                            </div>
                            <div className="col col-12 col-sm-6 col-md-4">

                                <label htmlFor="" className="form-label">E-mail</label>
                                <input type="text" className="form-control" placeholder="abc@mail" />

                            </div>
                            <div className="col col-12 col-sm-6 col-md-4">

                                <label htmlFor="" className="form-label">Service Type</label>
                                <input type="text" className="form-control" />

                            </div>
                            <div className="col col-12 col-sm-6 col-md-4">

                                <label htmlFor="" className="form-label">Service Date</label>
                                <input type="date" className="form-control" />

                            </div>
                            <div className="col col-12 col-sm-6 col-md-4">


                                <label htmlFor="" className="form-label">Estimated Cost</label>
                                <input type="text" className="form-control" />

                            </div>
                            <div className="col col-12 col-sm-6 col-md-4">


                                <label htmlFor="" className="form-label">Service Advisor</label>
                                <input type="text" className="form-control" />

                            </div>
                            <div className="col col-12">


                                <label htmlFor="" className="form-label">Remarks</label>
                                <input type="textarea" className="form-control" />

                            </div>
                            <div className="col col-12">

                                <button className="btn btn-success">Register</button>

                            </div>
                        </div>

                    </div>
                </div>
            </div>

        </div>
    )
}

export default RegService