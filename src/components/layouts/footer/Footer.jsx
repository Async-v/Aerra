import React from 'react'
import "../footer/Footer.css"

const Footer = () => {
    return (
        <footer>
            <div className="info">
                <div className="footer-left">


                    <div class="profile">
                        <img src="https://images.unsplash.com/photo-1775162240286-10a9d729f84c?w=600" alt="profile" />
                        <div>
                            <h4>AMORA SORIS</h4>
                            <p className='info-hidden'>PHOTOGRAPHER</p>
                        </div>
                    </div>

                    <div class="content info-hidden">
                        <p>
                            I create clean, timeless photography and video that tell stories through
                            light and motion.
                        </p>
                    </div>

                    <button class="btn info-hidden">WORK WITH ME</button>
                </div>


                <div class="footer-right">
                    <i class="ri-facebook-line"></i>
                    <i class="ri-bluesky-line"></i>
                    <i class="ri-instagram-line"></i>
                </div>
            </div>



            <div class="menu">
                <div class="choose">
                    <p>SELECTED WORK</p>
                    <i class="ri-arrow-up-s-fill"></i>
                </div>

                <div class="dropdown">
                    <p>ALL</p>
                    <p>GREEN</p>
                    <p>YELLOW</p>
                    <p>ORANGE</p>
                    <p>RED</p>
                    <p>GRAY</p>
                    <p>BLUE</p>
                    <p>PURPLE</p>
                </div>
            </div>



            {/* <div class="menu">
                <div class="choose">
                    <p>SELECTED WORK</p>
                    <i class="ri-arrow-up-s-fill"></i>
                </div>
                <div class="links">
                    <a href="#">work</a>
                    <a href="#">about</a>
                    <a href="#">contact</a>
                    <a href="#">utility pages</a>
                </div>
            </div> */}
        </footer>
    )
}

export default Footer