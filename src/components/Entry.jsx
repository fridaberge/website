const base = import.meta.env.BASE_URL

export default function Entry() {
    const hours = new Date().getHours()
    let timeOfDay

    if (hours < 12) {
    timeOfDay = "morning"
  } else if (hours >= 12 && hours < 17) {
    timeOfDay = "afternoon"
  } else if (hours < 21) {
    timeOfDay = "evening"
  } else {
    timeOfDay = "night"
  }


    return (
        <div className="boxes">
            <section className = "first-two-boxes">
                <article className="box1">
                    <span
                        className="time-icon"
                        style={{
                            maskImage: `url("${base}images/${timeOfDay}.png")`,
                            WebkitMaskImage: `url("${base}images/${timeOfDay}.png")`,
                        }}
                        role="img"
                        aria-label={`Icon for ${timeOfDay}`}
                        />
                        
                    <h1>Hi good {timeOfDay}!</h1>
                    <p>Welcome to my website. Here you have the chance to get to know me better. This page has an overview of my academic history as well as my hobbies. Feel free to reach out if you want to meet for a little chat!</p>
                </article>
                <article className="box2">
                    <img src={`${base}images/pb.jpg`} alt="Picture of Frida" />

                </article>
            </section>
            <section className = "second-two-boxes">
                <article className="box4">
                    <a
                        className="email-icon"
                        href="mailto:fridatberge@gmail.com"
                        title="fridatberge@gmail.com"
                        style={{
                            maskImage: `url("${base}images/email.png")`,
                            WebkitMaskImage: `url("${base}images/email.png")`,
                        }}
                        aria-label="Send meg en e-post"
                    />
                <h1>Contact me</h1>
                </article>
                <article className="hobbies-box">
                    <h1>My hobbies</h1>
                    <p>Click on the icons to explore my hobbies</p>
                    <section className="hobby-icons">
                        <span
                            className="crochet-icon"
                            style={{
                                maskImage: `url("${base}images/crochet.png")`,
                                WebkitMaskImage: `url("${base}images/crochet.png")`,
                            }}
                            role="img"
                            aria-label={`Icon for crochet`}
                            />

                         <span
                            className="skating-icon"
                            style={{
                                maskImage: `url("${base}images/ice-skate.png")`,
                                WebkitMaskImage: `url("${base}images/ice-skate.png")`,
                            }}
                            role="img"
                            aria-label={`Icon for ice-skating`}
                            />

                         <span
                            className="diving-icon"
                            style={{
                                maskImage: `url("${base}images/diving.png")`,
                                WebkitMaskImage: `url("${base}images/diving.png")`,
                            }}
                            role="img"
                            aria-label={`Icon for diving`}
                            />

                         <span
                            className="nail-icon"
                            style={{
                                maskImage: `url("${base}images/nail.png")`,
                                WebkitMaskImage: `url("${base}images/nail.png")`,
                            }}
                            role="img"
                            aria-label={`Icon for nail`}
                            />
                        </section>
                </article>
            </section>

            <section className="third-two-boxes">
                <a
                    className="hobbies-box page-box"
                    href={`${base}projects/`}
                >
                    <h1>Projects</h1>

                    <div className="hobby-icons" aria-hidden="true">
                        <span
                            className="projects-icon"
                            style={{
                                maskImage: `url("${base}images/projects.png")`,
                                WebkitMaskImage: `url("${base}images/projects.png")`,
                            }}
                        />
                    </div>
                </a>

                <a
                    className="hobbies-box page-box"
                    href={`${base}travel/`}
                >
                    <h1>Travel</h1>

                    <div className="hobby-icons" aria-hidden="true">
                        <span
                            className="travel-icon"
                            style={{
                                maskImage: `url("${base}images/travel.png")`,
                                WebkitMaskImage: `url("${base}images/travel.png")`,
                            }}
                        />
                    </div>
                </a>
            </section>
            
        </div>
    )
    
}