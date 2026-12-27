import { memo } from "react";
import { Link } from "react-router-dom";

import {
    FaGlobe,
    FaCode,
    FaMobileAlt,
    FaShoppingCart,
    FaTools,
    FaPlug,
    FaArrowRight,
    FaLaptopCode
} from "react-icons/fa";

import Header from "../components/Header";
import ContactUs from "../components/ContactUs";
import Footer from "../components/Footer";

import companyImage from "../assets/Images/angelcodesolutions.png";

import "./Home.css";

const services = [
    {
        icon: FaGlobe,
        title: "Web Development",
        description:
            "Modern, responsive websites designed around your business and customers."
    },
    {
        icon: FaCode,
        title: "Custom Software",
        description:
            "Customized software solutions that simplify and improve your business operations."
    },
    {
        icon: FaMobileAlt,
        title: "Mobile Applications",
        description:
            "User-friendly mobile applications designed for modern businesses."
    },
    {
        icon: FaShoppingCart,
        title: "E-commerce Solutions",
        description:
            "Online stores that help your business sell products and reach more customers."
    },
    {
        icon: FaTools,
        title: "Website Maintenance",
        description:
            "Website updates, improvements, troubleshooting and ongoing technical support."
    },
    {
        icon: FaPlug,
        title: "API Integration",
        description:
            "Connect your applications, services and business systems efficiently."
    }
];

const Home = () => {

    return (
        <>

            {/* Header */}

            <Header />

            <main className="home-wrapper">

                {/* Hero Section */}

                <section className="hero-section" id="home">

                    <div className="hero-content">
                        {/* Welcome message */}
                        <p className="hero-subtitle">
                            Welcome to AngelCode Solutions
                        </p>
                        {/* Main headline */}
                        <h1 className="hero-title">
                            Building Digital Solutions
                            for Your <span>Business</span>
                        </h1>
                        {/* Company services description */}
                        <p className="hero-description">
                            Custom websites, software development
                            and modern web applications.
                        </p>
                        {/* Call-to-action buttons */}
                        <div className="hero-buttons">

                            <Link
                                to="/get-started"
                                className="hero-primary"
                            >
                                Get Started
                                <FaArrowRight />
                            </Link>
                            {/* Navigate to the projects section */}
                            <a
                                href="#projects"
                                className="hero-secondary"
                            >
                                View Projects
                            </a>

                        </div>

                    </div>

                </section>


                {/* Introduction Section */}

                <section className="introduction" id="about">

                    <div className="home-container">

                        <div className="section-heading">

                            <p className="section-subtitle">
                                Who We Are
                            </p>

                            <h2>About Our Company</h2>

                        </div>

                        <div className="companyName_image">
                             {/* Company image */}
                            <img
                                src={companyImage}
                                alt="AngelCode Solutions"
                                loading="lazy"
                            />
                            {/* Company introduction paragraph */}
                            <div className="Intro_paragraph">

                                <p>
                                    AngelCode Solutions builds custom
                                    websites and web apps for small
                                    businesses in San Antonio and beyond.
                                </p>

                                <p>
                                    I’ll work directly with you to make
                                    it easier for customers to find
                                    your business, book a service,
                                    or place an order.
                                </p>

                                <p>
                                    Whether you’re launching your first
                                    site or updating one you’ve outgrown,
                                    I’ll build around what your customers
                                    need and how you run your business.
                                </p>

                                <Link
                                    to="/get-started"
                                    className="about-button"
                                >
                                    Let's Work Together
                                    <FaArrowRight />
                                </Link>

                            </div>

                        </div>

                    </div>

                </section>


                {/* Services Section */}

                <section
                    className="home-services"
                    id="services"
                >

                    <div className="home-container">

                        <div className="section-heading">

                            <p className="section-subtitle">
                                What We Do
                            </p>

                            <h2>Our Services</h2>

                            <p className="section-description">
                                Technology solutions designed to help
                                your business grow, operate efficiently
                                and reach more customers.
                            </p>

                        </div>

                        <div className="services-grid">

                            {services.map((service) => {

                                const ServiceIcon = service.icon;

                                return (

                                    <article
                                        className="service-card"
                                        key={service.title}
                                    >

                                        <ServiceIcon
                                            className="service-icon"
                                        />

                                        <h3>{service.title}</h3>

                                        <p>
                                            {service.description}
                                        </p>

                                    </article>

                                );
                            })}

                        </div>

                        <div className="services-button-container">

                            <a
                                href="/documents/services.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="about-button"
                            >
                                Explore Our Services
                                <FaArrowRight />
                            </a>

                        </div>

                    </div>

                </section>


                {/* Projects Section */}

                <section className="projects" id="projects">
                    <div className="home-container">
                        <div className="section-heading">

                            <p className="section-subtitle">
                                Our Work
                            </p>

                            <h2>Projects & Portfolio</h2>
                        </div>

                        <div className="project-List">

                            <p>
                                Explore a selection of personal and
                                client projects developed by AngelCode
                                Solutions. Each project includes a
                                detailed case study highlighting its
                                objectives, development process,
                                technologies used, and solutions
                                implemented.
                            </p>

                            <p>
                                Our portfolio reflects our commitment
                                to delivering innovative, functional,
                                and reliable digital solutions tailored
                                to unique business needs.
                            </p>

                        </div>

                        <div
                            className="project-Title"
                            id="portfolio"
                        >

                            <FaLaptopCode
                                className="project-icon"
                            />

                            <h3>COMING SOON!</h3>

                            <p>
                                Exciting projects are currently
                                in development. Stay tuned!
                            </p>

                        </div>

                    </div>

                </section>


                {/* Call To Action */}

                <section className="home-cta">

                    <div className="home-container">

                        <h2>
                            Ready to Bring Your Ideas to Life?
                        </h2>

                        <p>
                            Let's work together to create a digital
                            solution that helps your business succeed.
                        </p>

                        <Link
                            to="/get-started"
                            className="hero-primary"
                        >
                            Start Your Project
                            <FaArrowRight />
                        </Link>

                    </div>

                </section>


                {/* Contact Section */}

                <section className="home-contact" id="contact">

                    <ContactUs />

                </section>

            </main>


            {/* Footer */}

            <Footer />

        </>
    );
};

export default memo(Home);