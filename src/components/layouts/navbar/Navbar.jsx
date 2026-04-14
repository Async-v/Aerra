import React, { useState } from 'react'
import "../navbar/Navbar.css"

const Navbar = () => {

    const [toggleMenu, setToggleMenu] = useState(false)

    const handleClick = () => {
        toggleMenu ? setToggleMenu(false) : setToggleMenu(true)
    }

    return (
        <header>
            <div className={`nav ${toggleMenu ? "active" : ""}`}>
                <div className='nav-top'>
                    <div class="logo">
                        <span>Æ</span>
                        <span>R</span>
                        <span>R</span>
                        <span>A</span>
                        <span>®</span>
                    </div>
                    <button onClick={handleClick} class="ham-bugger">
                        <span class="line"></span>
                        <span class="line"></span>
                    </button>
                </div>
                <div className={`nav-menu ${toggleMenu ? "active" : ""}`}>
                    <div className='link'>
                        <i class="ri-arrow-right-s-line"></i>
                        <a href="#">work</a>
                    </div>
                    <div className='link'>
                        <i class="ri-arrow-right-s-line"></i>
                        <a href="#">about</a>
                    </div>
                    <div className='link'>
                        <i class="ri-mail-line"></i>
                        <a href="#">contact</a>
                    </div>
                    <div className='link'>
                        <i class="ri-add-line"></i>
                        <a href="#">utility pages</a>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Navbar