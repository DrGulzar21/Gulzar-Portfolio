import "./../styles/Supervision.css";

function Supervision() {

    const students = [

        "Heart Disease Prediction using Machine Learning",

        "Blood Cell Classification using Deep Learning",

        "Blockchain Based Smart Healthcare",

        "Flight Delay Prediction",

        "Face Spoof Detection",

        "Software Testing using Machine Learning",

        "Diabetes Detection",

        "Breast Cancer Diagnosis",

        "Object Recognition using Deep Learning",

        "Face Recognition Attendance System"

    ];

    return (

        <section className="supervision" id="supervision">

            <h2>Research Supervision</h2>

            <div className="student-grid">

                {

                    students.map((student, index) =>

                        <div className="student-card" key={index}>

                            {student}

                        </div>

                    )

                }

            </div>

        </section>

    );

}

export default Supervision;
