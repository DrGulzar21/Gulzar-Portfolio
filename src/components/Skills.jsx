import "./../styles/Skills.css";

function Skills() {

    const skills = [

        "Python",

        "C",

        "C++",

        "Java",

        "MATLAB",

        "Machine Learning",

        "Deep Learning",

        "Computer Vision",

        "Natural Language Processing",

        "Data Analytics",

        "Power BI",

        "Cloud Computing",

        "Oracle",

        "SQL Server",

        "Linux",

        "Windows"

    ];

    return (

        <section className="skills" id="skills">

            <h2>Skills & Expertise</h2>

            <div className="skills-grid">

                {

                    skills.map((skill, index) =>

                        <div className="skill-card" key={index}>

                            {skill}

                        </div>

                    )

                }

            </div>

        </section>

    );

}

export default Skills;
