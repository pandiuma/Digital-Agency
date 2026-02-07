import { clients } from '../data/clients'

const Clients = () => {
    return (
        <section className="clients">
            <h2>Trusted By</h2>

            <div className="client-slider">
                {clients.map((client, index) => (
                    <div className="client-logo" key={index}>
                        {client}
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Clients