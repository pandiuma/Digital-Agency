import { useEffect, useState } from 'react'

const CounterItem = ({ value, label }) => {
    const [count, setCount] = useState(0)

    useEffect(() => {
        let start = 0
        const interval = setInterval(() => {
            start++
            setCount(start)
            if (start === value) clearInterval(interval)
        }, 20)

        return () => clearInterval(interval)
    }, [value])

    return (
        <div className="counter-item">
            <h3>{count}+</h3>
            <p>{label}</p>
        </div>
    )
}

const Counter = () => {
    return (
        <section className="counter">
            <CounterItem value={120} label="Projects Completed" />
            <CounterItem value={80} label="Happy Clients" />
            <CounterItem value={10} label="Years Experience" />
        </section>
    )
}

export default Counter