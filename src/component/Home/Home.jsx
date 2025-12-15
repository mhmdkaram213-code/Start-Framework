import React from 'react'
import profile from '../../assets/avataaars.svg'
export default function Home() {
    return (
        <div className='home py-4 d-flex flex-column justify-content-center align-items-center text-center text-white'>
            <img src={profile} className='mb-4' alt="" />
            <h1 className='fw-bold mb-3'>START FRAMEWORK</h1>
            <div className="d-flex align-items-center justify-content-center mb-3">
                <div className="line me-3 bg-white"></div>
                <i className="fa-solid fa-star"></i>
                <div className="line ms-3 bg-white"></div>
            </div>
            <p>Graphic Artist - Web Designer - Illustrator</p>
        </div>
    )
}
