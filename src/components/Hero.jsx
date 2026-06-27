import "./../styles/Hero.css";

function Hero() {
    return (
        <section className="hero">
            <div className="hero-content">
                <h1>Dr. Gulzar Ahmad</h1>
                <h2>
                    Assistant Professor & Head of Department
                </h2>
                <p>
                    Artificial Intelligence |
                    Machine Learning |
                    Deep Learning |
                    Data Analytics
                </p>
                <button> Download Cv </button>
            </div>

            <div className="hero-image">
                <img
                    src="/profile.png"
                    alt="Dr. Gulzar Ahmad"
                />
            </div>
        </section>
    );
}

export default Hero;
