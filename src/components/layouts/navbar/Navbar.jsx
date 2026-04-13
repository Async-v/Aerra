import React from 'react'
import "../navbar/Navbar.css"

const Navbar = () => {
    return (
        <header>
            <div class="logo">
                <span>Æ</span>
                <span>R</span>
                <span>R</span>
                <span>A</span>
                <span>®</span>
            </div>
            <div class="nav-links">
                <a href="#">work</a>
                <a href="#">about</a>
                <a href="#">contact</a>
                <a href="#">utility pages</a>
            </div>
            <div class="ham-bugger">
                <span class="line"></span>
                <span class="line"></span>
            </div>
        </header>
    )
}

export default Navbar