
const token = '0c8bd544bd76b7dd06104da03dbf7ed423b6641c'; 

const btn = document.getElementById('btnCheck');
const ipInput = document.getElementById('ipInput');
const cityNameSpan = document.getElementById('cityName');


function getCityByIp() {
    const ipValue = ipInput.value.trim(); 

    if (!ipValue) {
        alert("Пожалуйста, введите IP-адрес");
        return;
    }

    const url = "https://suggestions.dadata.ru/suggestions/api/4_1/rs/iplocate/address?ip=" + ipValue;

    const options = {
        method: "GET",
        mode: "cors",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
            "Authorization": "Token " + token
        }
    };

    fetch(url, options)
        .then(response => response.json())
        .then(result => {
            console.log(result); 
            
            if (result.location && result.location.data && result.location.data.city) {
                cityNameSpan.textContent = result.location.data.city;
            } else {
                cityNameSpan.textContent = "Город не определен";
            }
        })
        .catch(error => {
            console.log("Error:", error);
            cityNameSpan.textContent = "Ошибка при запросе";
        });
}

btn.addEventListener('click', getCityByIp);
ipInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        getCityByIp();
    }
});
