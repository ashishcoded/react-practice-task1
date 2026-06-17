import React from 'react'

const service = () => {
    return (
        <div className='service'>

            <div className="service-left">
                <button>Service</button>

                <p>Explore our full range of coaching, training, and tennis experiences. From first serve to match point — we've got the right program for you.
                </p>

                <button className='explore-btn'>
                    Explore More <i className="ri-arrow-right-up-line"></i>
                </button>
            </div>

            <div className="service-card1">
                <img src="/tennis.jpeg" alt="" />
                <div className="blur-badge">
                    Training Programs
                </div>
                <div className="card1-content">
                    <h3> Programs designed for
                        <br />
                        all ages and abilities.</h3>
                    <div className="arrow-btn">
                        <i className="ri-arrow-right-up-line"></i>
                    </div>
                </div>
            </div>


            <div className="service-card2">
                <div className="card2-img">
                    <img src="/ball.jpeg" alt="" />

                    <div className="blur-badge">
                        Court Access
                    </div>

                    <h3>
                        Hourly Court Rental
                    </h3>

                </div>

                <div className="card2-content">
                    <p>
                        Step into a space built for <br />
                        players — to grow, compete, <br />
                        and thrive.
                    </p>
                    <div className="arrow">
                        <button><i class="ri-arrow-left-line"></i></button>
                        <button><i class="ri-arrow-right-line"></i></button>
                    </div>
                </div>

                
            </div>
        </div>
    )
}

export default service
