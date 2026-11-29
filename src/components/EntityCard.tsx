import { API_URL } from "../api"
import type { IHorse } from "../types"
import { BREED_LABELS, GENDER_LABELS, SPECIALIZATION_LABELS } from "../util"

interface IHorseCardProps extends IHorse {
    onDelete: (documentId: string) => void
}

export function EntityCard({
    name,
    documentId,
    DOB,
    height,
    breed,
    training,
    photo,
    owner,
    suit,
    gender,
    specialization,
    onDelete,
}: IHorseCardProps) {
    const image = photo?.[0]

    return (
        <article className="card">
            <div className="card__cover">
                {image ? (
                    <img
                        src={`${API_URL}${image.url}`}
                        alt={image.alternativeText ?? name}
                    />
                ) : (
                    <span>{name.charAt(0).toUpperCase()}</span>
                )}
                {height != null && <b className="card__badge">{height} см</b>}
            </div>
            <div className="card__body">
                <h3>{name}</h3>
                {suit && <p className="card__desc">Масть: {suit}</p>}
                <p className="card__meta">
                    Порода: {BREED_LABELS[breed]} · Пол: {GENDER_LABELS[gender]}
                </p>
                {DOB && (
                    <p className="card__meta">
                        Дата рождения:{" "}
                        {new Date(DOB).toLocaleDateString("ru-RU")}
                    </p>
                )}
                {owner && <p className="card__meta">Владелец: {owner}</p>}
                {training != null && (
                    <p className="card__meta">
                        Обучена: {training ? "Да" : "Нет"}
                    </p>
                )}
                {specialization && (
                    <p className="card__meta">
                        Специализация: {SPECIALIZATION_LABELS[specialization]}
                    </p>
                )}
            </div>
            <footer className="card__footer">
                <strong>{name}</strong>
                <button
                    className="link-btn"
                    onClick={() => onDelete(documentId)}
                >
                    Удалить
                </button>
            </footer>
        </article>
    )
}