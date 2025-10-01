function carregar(){
    var img = document.getElementById('foto')
    let info = document.getElementById('infohora');
    var sys = new Date();
    var hora = `${sys.getHours()}:${sys.getMinutes()}`;
    var turno = sys.getHours();

    if(turno<=12){
        //BOM DIA
        img.src='img/manha.png'
        document.querySelector('h1').innerHTML="Bom dia";
        document.querySelector('main').style.background="#f5f5bdff";
        var dia = "manhã";
    }
    else if(turno>12 && turno<=18){
        //BOA TARDE
        img.src='img/tarde.png'
        document.querySelector('h1').innerHTML="Boa tarde";
        document.querySelector('main').style.background="#f7c195ff";
        document.querySelector('main').style.color="#3d352cff";
        var dia = "tarde";
    }
    else{
        //BOA NOITE
        img.src='img/noite.png'
        document.querySelector('h1').innerHTML="Boa noite";
        document.querySelector('main').style.background="#0b0328ff"
        document.querySelector('main').style.color="#8791f9ff";
        var dia = "noite";
    }

    infohora.innerHTML = `Agora são exatamente ${hora} da ${dia}`

}
