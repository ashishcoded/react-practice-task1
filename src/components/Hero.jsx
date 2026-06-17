import React from 'react'

const Hero = () => {
    return (
        <div>
            <div className='image-container'>
                <div className="hero-content">
                    <h1>Unleash Your Inner Champion Today. <br />
                        All In One Place.</h1>
                    <p>Join the ultimate tennis experience — where passion meets performance. <br />
                        and every swing brings you closer to victory.</p>
                    <button>Start your journey</button>
                </div>
                <div className="hero-left">
                    <p>Train with real professionals. <br />
                        Get the real results.</p>
                <div className="review-profile">
                    <img src="/32.jpg" alt="" />
                    <img src="/44.jpg" alt="" />
                    <img src="/76.jpg" alt="" />
                </div>
                </div>
                <div className="social">
                    <a href="#">Instagram <i class="ri-arrow-right-up-line"></i></a>
                    <a href="#">Facebook <i class="ri-arrow-right-up-line"></i></a>
                    <a href="#">Linkedin <i class="ri-arrow-right-up-line"></i></a>
                </div>
            </div>
        </div>
    )
}

export default Hero
