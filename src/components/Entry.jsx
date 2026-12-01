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
                        
                    <h1>Welcome and good {timeOfDay}!</h1>
                </article>
                <article className="box2">
                    <img src={`${base}images/pb.jpg`} alt="Picture of Frida" />

                </article>
            </section>
            <section className = "second-two-boxes">
                <article className="box3">
                    <h1>hello from box3</h1>
                </article>
                <article className="special-box">
                <h1>hello from special box</h1>
                </article>
            </section>
        </div>
    )
    
}