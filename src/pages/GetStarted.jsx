import { memo } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./GetStarted.css";

const GetStarted = () => {
    return (
        <>
            <Header />

            <main className="get-started-container">

                <h1>Start Your Project</h1>

                <p>
                    Tell us about your business and project
                    requirements. Let's bring your ideas to life.
                </p>

                <h2>COMING SOON!</h2>

            </main>

            <Footer />
        </>
    );
};

export default memo(GetStarted);