import './styles.css'

export function CardPrev({ weather }){
    return(
        <div className="card-prev">
            <h1 className="tittle-card-prev">Amanhã ({weather.forecast[1].weekday}, {weather.forecast[1].date})</h1>
            <img src={`./icons-weather/${weather.forecast[1].condition}.svg`} className="img-card-prev" />
            <p className="temp-card-prev">{weather.forecast[1].min}/{weather.forecast[1].max}°</p>
        </div>
    )
}