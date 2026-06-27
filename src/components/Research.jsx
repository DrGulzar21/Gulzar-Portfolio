import "./../styles/Research.css";

function Research(){

    const researchAreas=[

        "Artificial Intelligence",

        "Machine Learning",

        "Deep Learning",

        "Computer Vision",

        "Natural Language Processing",

        "Digital Image Processing",

        "Data Analytics",

        "Cloud Computing",

        "Internet of Things",

        "Big Data",

        "Fuzzy Inference Systems",

        "Smart Cities"

    ];

    return(

        <section className="research" id="research">

            <h2>Research Areas</h2>

            <div className="research-grid">

                {
                    researchAreas.map((area,index)=>

                        <div className="research-card" key={index}>

                            {area}

                        </div>

                    )
                }

            </div>

        </section>

    );

}

export default Research;
