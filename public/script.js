
document.querySelector('.search').addEventListener('submit', async (event) => {

    event.preventDefault();

    const input = document.querySelector('#searchInput').value.trim();
    const panel = document.querySelector('.panel')
    const ponteir = document.querySelector('.circle .circle_ponteir')
    const img = document.querySelector('img')
    

    if (input !== '') {

        showWarning('Carregando...');

        try {

            const resposta = await fetch(
                `/clima?cidade=${encodeURIComponent(input)}`
            );

            const dados = await resposta.json();

            if (!resposta) {
               showWarning('cuzin');
            }

           console.log(dados);
           panel.setAttribute('style', 'display: flex;'); 
           let nome = dados.name;
           let temp = dados.main.temp;
           let country = dados.sys.country;
           let windang = dados.wind.deg;
           let wind = dados.wind.speed;
           let codImg = dados.weather[0].icon;
           document.querySelector('.titulo').innerHTML = `${nome}, ${country}`;
           document.querySelector('.textgraus').innerHTML = `${temp}<sup>°C</sup>`;
           document.querySelector('.textKm').innerHTML = `${wind}<span>km/h</span>`;
           ponteir.setAttribute('style', `transform: rotate(${windang}deg);`);
           img.setAttribute('src',`http://openweathermap.org/img/wn/${codImg}@2x.png`);
           showWarning(' '); 

        } catch (error) {

            showWarning('Cidade não encontrada, digite novamente.');
            panel.setAttribute('style', 'display: none;'); 
            console.error(error);

        }

    } else {

        panel.setAttribute('style', 'display: none;');
        showWarning('Digite um valor válido, por favor.');

    }

});

function showWarning(msg) {
    document.querySelector('.aviso').textContent = msg;
}
