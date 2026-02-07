import { services } from '../data/services'

const Services = () => {
    return (
        <section className="services">
            <h2>Our Services</h2>

            <div className="service-grid">
                {services.map((service, index) => (
                    <div className="service-card" key={index}>
                        <h3>{service.title}</h3>
                        <p>{service.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Services