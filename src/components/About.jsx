import React from 'react'

const About = () => {
    return (
        <div className='about'>
            <div className="about-container">
                <div className="about-left">
                    <button>About Horizon</button>
                </div>
                <div className="about-right"> <p>
                    At Horizon, we don't just play tennis — we live it. Since 2021, our club has been a home for players of all levels, from eager beginners to seasoned pros.
                </p></div>
            </div>
            <div className="about-grid">
                <div className="card dark-card">
                    <h3>Professional hard courts  <span>with tournament-grade  lighting &  <br />climate control  — play in</span>  perfect conditions, in any <br /> season.</h3>
                    <div className="game-mode">
                        <img src="/toggle.png" alt="" />
                        <span className='toggle-text'>Game Mode</span></div>
                </div>
                <div className="card img-card">
                    <div className="blur-badge">Private & Group Lessons</div>
                    <img src="/1212.jpg" alt="" />

                </div>
                <div className="card light-card">
                    <h2>100+</h2>
                    <h4>Pro Coaches</h4>
                    <p>Certified professionals ready to boost your game from first serve to tournament level.</p>
                    <div className="levels">
                        <div className="level-rows"><div className="text">Beginner</div>
                            <div className="dots">
                                ● ● ● ● ● ● ● ● ● ●
                            </div>
                        </div>
                        <div className="level-rows"><div className="text">Intermediate</div>
                            <div className="dots">
                                ● ● ● ● ● ● ● ●
                            </div>
                        </div>
                        <div className="level-rows"><div className="text">Advanced</div>
                            <div className="dots">
                               ● ● ● ● ● ● ●
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="about-short">
                <p>A few more facts about us in numbers</p>
                <div className="four-grid">
                    <div className="stat-box">
                        <h2>12 000+</h2>
                        <span>Hours of play annually</span>
                    </div>
                     <div className="stat-box">
                        <h2>89%</h2>
                        <span>Player Retention Rate</span>
                    </div>
                     <div className="stat-box">
                        <h2>1,200+</h2>
                        <span>Active Members</span>
                    </div>
                     <div className="stat-box">
                        <h2>125+</h2>
                        <span>Annual Tournaments</span>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default About
