import "./../styles/Navbar.css";
function Navbar() {
    return (
        <nav className="navbar">
            <div className="logo">
                Dr. Gulzar Ahmad
            </div>
            <ul className="nav-links">
                <li><a href="#">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#experience">Experience</a></li>
                <li><a href="#research">Research</a></li>
                <li><a href="#publications">Publications</a></li>
                <li><a href="#supervision">Supervision</a></li>
                <li><a href="#education">Education</a></li>
                <li><a href="#skills">Skills</a></li>
                <li><a href="#contact">Contact</a></li>

            </ul>

        </nav>
    );
}
export default Navbar;
