import { useState, type FormEvent } from 'react'
import alienSeal from '../assets/alien-seal.png'
import angelSeal from '../assets/angel-seal.png'
import basicSeal from '../assets/basic-seal.png'
import coolSeal from '../assets/cool-seal.png'
import devilSeal from '../assets/devil-seal.png'
import fishSeal from '../assets/fish-seal.png'
import flowerSeal from '../assets/flower-seal.png'
import greySeal from '../assets/grey-seal.png'
import maskedSeal from '../assets/masked-seal.png'
import nerdSeal from '../assets/nerd-seal.png'
import partySeal from '../assets/party-seal.png'
import prettySeal from '../assets/pretty-seal.png'
import propellorSeal from '../assets/propellor-seal.png'
import romanticSeal from '../assets/romantic-seal.png'
import royalSeal from '../assets/royal-seal.png'
import spottedSeal from '../assets/spotted-seal.png'
import vampireSeal from '../assets/vampire-seal.png'
import wizardSeal from '../assets/wizard-seal.png'
import namesCsv from '../data/combined_names.csv?raw'
import { Sealify } from './Sealify'

const names = namesCsv
    .split(/\r?\n/)
    .slice(1)
    .map((row) => row.split(',')[0]?.trim())
    .filter((name): name is string => Boolean(name))

const sealPositions = [
    { src: alienSeal, x: 8, y: -5, rotation: -12 },
    { src: angelSeal, x: 29, y: -8, rotation: 8 },
    { src: coolSeal, x: 50, y: -9, rotation: -5 },
    { src: devilSeal, x: 71, y: -8, rotation: 10 },
    { src: fishSeal, x: 92, y: -5, rotation: -8 },
    { src: flowerSeal, x: 104, y: 12, rotation: 9 },
    { src: greySeal, x: 105, y: 37, rotation: -10 },
    { src: maskedSeal, x: 105, y: 63, rotation: 8 },
    { src: nerdSeal, x: 104, y: 88, rotation: -6 },
    { src: partySeal, x: 92, y: 105, rotation: 11 },
    { src: prettySeal, x: 71, y: 108, rotation: -9 },
    { src: propellorSeal, x: 50, y: 109, rotation: 7 },
    { src: romanticSeal, x: 29, y: 108, rotation: -11 },
    { src: royalSeal, x: 8, y: 105, rotation: 8 },
    { src: spottedSeal, x: -4, y: 83, rotation: -8 },
    { src: vampireSeal, x: -5, y: 58, rotation: 11 },
    { src: wizardSeal, x: -5, y: 33, rotation: -9 },
    { src: basicSeal, x: -4, y: 8, rotation: 7 },
]

function Homepage() {
    const [name, setName] = useState('')
    const [sealifiedName, setSealifiedName] = useState('')

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        const result = Sealify(name)
        if (result) {
            setSealifiedName(result)
        }
    }

    function handleRandomName() {
        const randomName = names[Math.floor(Math.random() * names.length)]
        if (randomName) {
            setName(randomName)
            setSealifiedName(Sealify(randomName))
        }
    }

    return (
        <main className="homepage">
            <header className="page-heading">
                <h1>Sealify your name</h1>
                <p>What would your name be if you were a seal?</p>
            </header>

            <section className="seal-stage" aria-label="Seal name generator">
                <div className="seal-frame">
                    <div className="seal-orbit" aria-hidden="true">
                        {sealPositions.map((seal) => (
                            <img
                                key={seal.src}
                                src={seal.src}
                                alt=""
                                style={{
                                    left: `${seal.x}%`,
                                    top: `${seal.y}%`,
                                    rotate: `${seal.rotation}deg`,
                                }}
                            />
                        ))}
                    </div>

                    <div className="generator">
                        <button className="random-button" type="button" onClick={handleRandomName}>
                            Get a random seal name
                        </button>
                        <span className="divider">or</span>
                        <p className="form-prompt">Sealify your name</p>
                        <form className="name-form" onSubmit={handleSubmit}>
                            <label className="visually-hidden" htmlFor="name-input">
                                Your name
                            </label>
                            <input
                                id="name-input"
                                value={name}
                                onChange={(event) => setName(event.target.value)}
                                placeholder="Enter your name here..."
                            />
                            <button className="submit-button" type="submit" aria-label="Sealify name">
                                <img src={basicSeal} alt="" />
                            </button>
                        </form>
                        {sealifiedName && (
                            <p className="result" aria-live="polite">
                                {sealifiedName}
                            </p>
                        )}
                    </div>
                </div>
            </section>
        </main>
    )
}

export default Homepage
