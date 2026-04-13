import React from 'react'
import MainLayout from '../components/layouts/backgroundGrid/MainLayout'
import Navbar from '../components/layouts/navbar/Navbar'
import Footer from '../components/layouts/footer/Footer'

const Home = () => {
    return (
        <>
            <Navbar />
            <MainLayout />
            <Footer />
        </>
    )
}

export default Home