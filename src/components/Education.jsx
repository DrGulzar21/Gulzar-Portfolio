import "./../styles/Education.css";

function Education() {

    const education = [

        {
            degree: "PhD Computer Science",
            year: "2021",
            university: "NCBA&E"
        },

        {
            degree: "MS Computer Science",
            year: "2015",
            university: "NCBA&E"
        },

        {
            degree: "MBA",
            year: "2013",
            university: "Virtual University"
        },

        {
            degree: "MCS",
            year: "2002",
            university: "University of Lahore"
        }

    ];

    return (

        <section className="education" id="education">

            <h2>Education</h2>

            {

                education.map((item, index) =>

                    <div className="edu-card" key={index}>

                        <h3>{item.degree}</h3>

                        <h4>{item.university}</h4>

                        <p>{item.year}</p>

                    </div>

                )

            }

        </section>

    );

}

export default Education;
