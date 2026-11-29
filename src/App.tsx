import { EntityCard } from "./components/EntityCard"
import { EntityForm } from "./components/EntityForm"
import { useEffect } from "react"
import { useHorsesStore } from "./store/useHorseStore"
import "./App.css"

export default function App() {
    const { horses, isLoading, error, getHorses, removeHorse } = useHorsesStore()

    useEffect(() => {
        getHorses()
    }, [getHorses])

    return (
        <div className="layout">
            <header className="top">
                <h1>Мои лошадки</h1>
                <span className="pill">{horses.length}</span>
            </header>
            <aside>
                <EntityForm />
            </aside>
            <main>
                {isLoading && horses.length === 0 ? (
                    <p className="hint">Загрузка…</p>
                ) : error ? (
                    <p className="error">Ошибка: {error}</p>
                ) : horses.length === 0 ? (
                    <p className="hint">Добавьте первую лошадь</p>
                ) : (
                    <div className="grid">
                        {horses.map((horse) => (
                            <EntityCard
                                key={horse.documentId}
                                {...horse}
                                onDelete={removeHorse}
                            />
                        ))}
                    </div>
                )}
            </main>
        </div>
    )
}
