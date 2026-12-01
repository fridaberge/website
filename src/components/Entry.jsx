const base = import.meta.env.BASE_URL

export default function Entry() {
    return (
        <div className="boxes">
            <section className = "first-two-boxes">
                <article className="box1">
                    <h1>hello from box</h1>
                </article>
                <article className="box2">
                    <img src={`${base}images/pb.jpg`} alt="Picture of Frida" />

                </article>
            </section>
            <section className = "second-two-boxes">
                <article className="box3">
                    <h1>hello from box3</h1>
                </article>
                <article className="box4">
                <h1>Contact me</h1>
                </article>
            </section>
        </div>
    )
    
}