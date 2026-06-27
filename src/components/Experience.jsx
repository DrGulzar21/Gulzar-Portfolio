import "./../styles/Experience.css";

function Experience() {
    const experience = [
        {
            year:"2024 - Present",
            title:"Founder",
            organization:"TrzyS Soft"
        },

        {
            year:"2024 - Present",
            title:"Assistant Professor & Head of Department",
            organization:"Minhaj University Lahore"
        },

        {
            year:"2022 - 2024",
            title:"Assistant Professor",
            organization:"University of South Asia"
        },

        {
            year:"2015 - 2022",
            title:"Lecturer / Assistant Professor",
            organization:"NCBA&E"
        },

        {
            year:"2002 - 2011",
            title:"Lecturer",
            organization:"Punjnad College"
        }

    ];

    return (
        <section className="experience" id="experience">
            <h2>Professional Experience</h2>
            {
                experience.map((job,index)=>
                    <div className="card" key={index}>
                        <h3>{job.title}</h3>
                        <h4>{job.organization}</h4>
                        <p>{job.year}</p>
                    </div>
                )
            }

        </section>
    );
}
export default Experience;
