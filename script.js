const APIKEY = '60c058a679935bb251523d3f7c14a39f'

const form = document.querySelector('form')
const search = document.querySelector('.search')
const main = document.querySelector('.main')

const url = (city) => `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIKEY}`

async function getWeatherByLocation(city) {
    const resp = await fetch(url(city), {origin: 'cors' })
    const respData = await resp.json()
  

    addWeatherToPage(respData)
}

function addWeatherToPage(data) {
    const temp = KtoC(data.main.temp)

    const weather = document.createElement('div')
    weather.classList.add('weather')

    weather.innerHTML = `
        <h2>${temp}°C</h2>
        <small>in ${search.value}</small>
    `

    main.innerHTML = ''

    main.appendChild(weather)
}

function KtoC(K) {
    return (K - 273.15).toFixed(2)
}

form.addEventListener('submit', (e) => {
    e.preventDefault()

    const city = search.value

    if (city) {
        getWeatherByLocation(city)
    }
})