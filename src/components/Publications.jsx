import "./../styles/Publications.css";

function Publications() {
    const publications = [
        {
            year: "2025",
            title: "Intelligent Waste Sorting for Urban Sustainability Using Deep Learning",
            journal: "Scientific Reports"
        },

        {
            year: "2023",
            title: "IoT Enhanced Autonomous Parking Solutions",
            journal: "Sensors"
        },

        {
            year: "2022",
            title: "Recognition of Urdu Handwritten Alphabet Using CNN",
            journal: "CMC"
        },

        {
            year: "2021",
            title: "Intelligent Ammunition Detection using CNN",
            journal: "CMC"
        },

        {
            year: "2019",
            title: "Diagnosis of Hepatitis B using Mamdani Fuzzy Inference System",
            journal: "Journal of Healthcare Engineering"
        }

    ];

    return (
        <section className="publications" id="publications">
            <h2>Selected Publications</h2>
            {
                publications.map((paper, index) =>
                    <div className="publication-card" key={index}>
                        <h3>{paper.title}</h3>
                        <p>{paper.journal}</p>
                        <span>{paper.year}</span>
                    </div>
                )
            }
        </section>
    );
}
export default Publications;
