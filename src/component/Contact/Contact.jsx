export default function Contact() {
    return (
        <div className='contact vh-100 d-flex justify-content-center align-items-center flex-column'>
            <h1 className='fw-bold mb-3'>CONTACT SECTION</h1>
            <div className="d-flex align-items-center justify-content-center mb-3">
                <div className="line me-3"></div>
                <i className="icon fa-solid fa-star"></i>
                <div className="line ms-3">
                </div>
            </div>
            <div className="container mt-5">
                <div className="row g-5 ">
                    <div className="col-md-12">
                        <div>
                            <input type="text" className="form-control" placeholder="userName"></input>
                        </div>
                    </div>
                    <div className="col-md-12">
                        <div>
                            <input type="number" className="form-control" placeholder="userAge"></input>
                        </div>
                    </div>
                    <div className="col-md-12">
                        <div>
                            <input type="email" className="form-control" placeholder="userEmail"></input>
                        </div>
                    </div>
                    <div className="col-md-12">
                        <div>
                            <input type="password" className="form-control" placeholder="userPassword"></input>
                        </div>
                    </div>
                    <div className="col-md-12">
                        <button className="btn btn-info w-25 text-white">send Message</button>
                    </div>
                </div>
            </div>
        </div>
    )
}
