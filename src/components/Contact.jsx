import "./../styles/Contact.css";

function Contact() {

    return (

        <section className="contact" id="contact">

            <h2>Contact</h2>

            <div className="contact-card">

                <p>
                    <strong>Name:</strong> Dr. Gulzar Ahmad
                </p>

                <p>
                    <strong>Email:</strong>
                    gulzarahmad.cs@mul.edu.pk
                </p>

                <p>
                    <strong>Phone:</strong>
                    +92 322 4770388
                </p>

                <p>
                    <strong>Location:</strong>
                    Lahore, Pakistan
                </p>

                <p>
                    <strong>Google Scholar:</strong>

                    <a
                        href="https://scholar.google.com/citations?user=5jrFynIAAAAJ"
                        target="_blank"
                        rel="noreferrer"
                    >

                        Visit Profile

                    </a>

                </p>

                <p>
                    <strong>ResearchGate:</strong>

                    <a
                        href="https://www.researchgate.net/profile/Gulzar-Ahmad-20"
                        target="_blank"
                        rel="noreferrer"
                    >

                        Visit Profile

                    </a>

                </p>

                <p>
                    <strong>ORCID:</strong>

                    <a
                        href="https://orcid.org/0000-0001-7930-6683"
                        target="_blank"
                        rel="noreferrer"
                    >

                        Visit Profile

                    </a>

                </p>

            </div>

        </section>

    );

}

export default Contact;
