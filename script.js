const formulario = document.getElementById("cepForm");
const resultado = document.getElementById("resultado");

formulario.addEventListener("submit",async(evento)=>{
    evento.preventDefault();
    //santização de dados
    const cep = document.getElementById("cep").value.replace(/\D/g,"");
    if(cep.length!=8){
        alert("Por favor, digite um CEP com 8 digitos");
        return;
    }
    resultado.innerHTML="Buscando...";
    try{
        const endereco = await fetch(`https://viacep.com.br/ws/${cep}/json/?`);
        const dados = await endereco.json();
        //console.log(dados)
        if(dados.error){
            resultado.innerHTML("CEP inválido.")
        }else{
            resultado.innerHTML="Rua: "+ dados.logradouro+"<br>" + "Bairro: "+ dados.bairro+"<br>" + "Cidade: " + dados.localidade + "-"+dados.uf;
            const dadosGeo = await fetch(`//https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cidade)}&count=1&language=pt&format=json&countryCode=BR`)
            const dadosGeoJson = await dadosGeo.json();
            console.log(dadosGeoJson);
            if(dadosGeoJson.results && dadosGeoJson.length>0 ){
                const{latitude,longitude} = dadosGeoJson.results[0];
                resultado.
                console.log(latitude)
                console.log(longitude)
            }else{
                console.log("Não entrou")
            }

            //https://geocoding-api.open-meteo.com/v1/search?name=rio+do+sul&count=1&language=pt&format=json&countryCode=BR           
        }
    }catch{
        resultado.innerHTML("Erro ao consultar o CEP")
    }
});