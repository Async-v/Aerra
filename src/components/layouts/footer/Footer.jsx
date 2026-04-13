import React from 'react'
import "../footer/Footer.css"

const Footer = () => {
    return (
        <footer>
            <div class="info">
                <div class="footer-left">
                    <div class="pic-name-info">
                            <img src="https://images.unsplash.com/photo-1775162240286-10a9d729f84c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxM3x8fGVufDB8fHx8fA%3D%3D" alt="" />
                            <p>AMORA SORIS</p>
                            <p class="occupied">PHOTOGRAPHER</p>
                    </div>
                    <div class="desc-social">
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus explicabo rem quas maiores.
                            Consequuntur deleniti iusto perspiciatis natus. Quam, fugit.</p>
                        <div class="social">
                            <span>f</span>
                            <span>X</span>
                            <span>i</span>
                        </div>
                    </div>
                    <div class="contact-btn">
                        WORK WITH ME
                    </div>
                </div>
                <div class="footer-right">
                    <div class="social">
                        <i class="ri-facebook-line"></i>
                        <i class="ri-bluesky-line"></i>
                        <i class="ri-instagram-line"></i>
                    </div>
                </div>
            </div>
            <div class="menu">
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
            </div>
        </footer>
    )
}

export default Footer