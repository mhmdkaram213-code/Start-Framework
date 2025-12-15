import { useState } from "react";
import img1 from "../../assets/poert1.png";
import img2 from "../../assets/port2.png";
import img3 from "../../assets/port3.png";
export default function Portfolio() {
    const [selectedImage, setSelectedImage] = useState(null);
    return (
        <div>
            <div className='portfolio my-5 vh-100 d-flex justify-content-center align-items-center flex-column'>
                <h1 className='fw-bold mb-3'>PORTFOLIO COMPONENT</h1>
                <div className="d-flex align-items-center justify-content-center mb-3">
                    <div className="line me-3"></div>
                    <i className="icon fa-solid fa-star"></i>
                    <div className="line ms-3">
                    </div>
                </div>
                <div className="container">
                    <div className="row">
                        <div className="col-md-4 mb-4">
                            <div className="portfolio-item position-relative">
                                <img src={img1} alt="Portfolio 1" className="img-fluid rounded-3" />
                                <div className="layer bg-info position-absolute top-0 start-0 bottom-0 end-0"
                                    onClick={() => setSelectedImage(img1)}>
                                    <div className="layer-icon d-flex justify-content-center align-items-center h-100 fw-bold text-white">
                                        <i className='fa-solid fa-plus fa-5x'></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 mb-4">
                            <div className="portfolio-item position-relative">
                                <img src={img2} alt="Portfolio 1" className="img-fluid rounded-3" />
                                <div className="layer bg-info position-absolute top-0 start-0 bottom-0 end-0"
                                    onClick={() => setSelectedImage(img2)}>
                                    <div className="layer-icon d-flex justify-content-center align-items-center h-100 fw-bold text-white">
                                        <i className='fa-solid fa-plus fa-5x'></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 mb-4">
                            <div className="portfolio-item position-relative">
                                <img src={img3} alt="Portfolio 1" className="img-fluid rounded-3" />
                                <div className="layer bg-info position-absolute top-0 start-0 bottom-0 end-0"
                                    onClick={() => setSelectedImage(img3)}>
                                    <div className="layer-icon d-flex justify-content-center align-items-center h-100 fw-bold text-white">
                                        <i className='fa-solid fa-plus fa-5x'></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 mb-4">
                            <div className="portfolio-item position-relative">
                                <img src={img1} alt="Portfolio 1" className="img-fluid rounded-3" />
                                <div className="layer bg-info position-absolute top-0 start-0 bottom-0 end-0"
                                    onClick={() => setSelectedImage(img1)}>
                                    <div className="layer-icon d-flex justify-content-center align-items-center h-100 fw-bold text-white">
                                        <i className='fa-solid fa-plus fa-5x'></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 mb-4">
                            <div className="portfolio-item position-relative">
                                <img src={img2} alt="Portfolio 1" className="img-fluid rounded-3" />
                                <div className="layer bg-info position-absolute top-0 start-0 bottom-0 end-0"
                                    onClick={() => setSelectedImage(img2)}>
                                    <div className="layer-icon d-flex justify-content-center align-items-center h-100 fw-bold text-white">
                                        <i className='fa-solid fa-plus fa-5x'></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 mb-4">
                            <div className="portfolio-item position-relative">
                                <img src={img3} alt="Portfolio 1" className="img-fluid rounded-3" />
                                <div className="layer bg-info position-absolute top-0 start-0 bottom-0 end-0"
                                    onClick={() => setSelectedImage(img3)}>
                                    <div className="layer-icon d-flex justify-content-center align-items-center h-100 fw-bold text-white">
                                        <i className='fa-solid fa-plus fa-5x'></i>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            {selectedImage && (<div className="portfolio-modal" onClick={() => setSelectedImage(null)}>
                    <img src={selectedImage} alt="" onClick={(e) => e.stopPropagation()} />
                </div>
            )}
        </div>
    )
}
