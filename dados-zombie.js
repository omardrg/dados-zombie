$(function(){
/*
	En el array de jugadores, cada posición es un objeto:
	nom = Nombre
	ptsPart = puntos de partida
	ptsTot = puntos totales
	vic = victorias
    pts = array de puntos por ronda
*/
    var jugadores = [];
    var rondas = 0;
    var color = true;
    
    function almacenajeLocal(){
        let datosDZ = {jugadores:jugadores,rondas:rondas,color:color};
        window.localStorage.setItem("DadosZombie",JSON.stringify(datosDZ));
        datosDZ = window.localStorage.getItem("DadosZombie");
        datosDZ = JSON.parse(datosDZ);
        console.log(datosDZ, typeof datosDZ);        
        console.table(datosDZ.jugadores, typeof datosDZ.jugadores);
        console.log(datosDZ.rondas, typeof datosDZ.rondas);
    }
    
    function generarTH(){
        var txtHtml = `<table class="table table-bordered border-secondary bg-transparent">
                            <thead class="bg-transparent">
                                <tr>
                                    <th class="fs-6  bg-transparent">Jgds</th>`;
        $.each(jugadores, function (i,v) {
            txtHtml += `<th class="text-center">${v.nom.toUpperCase()} <button class="btn btn-secondary rounded-circle btn-sm btnJugador" data-jugador="${i}"><i class="fas fa-minus"></i></button></th>`;
        });
        txtHtml += `</tr>
                    <tr>
                        <th class="fs-6 bg-transparent">Mrcdr</th>`;
        $.each(jugadores, function (i,v) {
            txtHtml += `<th class="fs-6 bg-transparent text-center">
                            <span id="v_j_${i}">V:${v.vic}</span>
                            -
                            <span id="pt_j_${i}">PT:${v.ptsTot}</span>
                        </th>`;
        });
        txtHtml += `</tr>
                    <tr>
                        <th class="fs-6 bg-transparent">Rnds</th>`;
        $.each(jugadores, function (i,v) {
            txtHtml += `<th class="bg-transparent text-center">
                            <span id="j_${i}">${v.ptsPart}</span>
                        </th>`;
        });
        txtHtml += `</tr>
                </thead>
                <tbody id="cuerpoTabla" class="bg-transparent">
                </tbody>
            </table>`;
        $("#listaJugadores").html(txtHtml);
    }

    function quitarJugador(num){
        jugadores.splice(num,1);
        rondas = 0;
        generarTH();
        almacenajeLocal();
    }

    function calculaPuntos(jug){
        let puntos = 0;
        for(i=1;i<=rondas;i++){
            let valor = parseInt( $("#j_"+jug+"_"+i).val() );
            puntos += valor;
            jugadores[jug].pts[i] = valor;
        }
        jugadores[jug].ptsPart = puntos;
        $("#j_"+jug).text(puntos);
        almacenajeLocal();
    }

    function reiniciar(){
		jugadores = [];
		rondas = 0;
		$("#listaJugadores").html("");
        almacenajeLocal();
    }

    function nuevaPartida(){
		let ganador = "-1";
		let puntos = "-1"
		$.each(jugadores, function (i,v) {
			if (v.ptsPart > puntos){
				ganador = i;
				puntos = v.ptsPart;
			}
			v.ptsTot += v.ptsPart;
			v.ptsPart = 0;
		});
		jugadores[ganador].vic += 1;
		rondas = 0;
		generarTH();
        $('#btnRonda').trigger('click');
    }

    function nuevaRonda(ronda=null,num=null) {
        if (num === null) {
            rondas++;
        } 
        let txtHtml = `<tr> 
                        <td class="bg-transparent">${(ronda === null)?rondas:ronda}</td>`;
		$.each(jugadores, function (i,v) {
			txtHtml += `<td class="bg-transparent">    
                            <input type="number" id="j_${i}_${(ronda === null)?rondas:ronda}" value="${(num === null)?0:num[i]}" data-puntos="${i}" data-jugador="${i}" class="form-control puntos bg-body bg-opacity-50" readonly>      
                        </td>`;
		})
		txtHtml += `</tr>`;
        $("#cuerpoTabla").append(txtHtml);
    }

    function modoColor(){
        let tema = ($('html').attr('data-bs-theme') == 'light')?'dark':'light';
        $('html').attr('data-bs-theme',tema);
        $('button').not('.btn-secondary').toggleClass(['btn-outline-dark','btn-outline-light']);
        color = !color;
        almacenajeLocal();
    }

    function nuevoJugador(){
        let nombre = $("#idJugador").val();
		if (nombre != "") {
            let jugador = {nom:nombre,ptsPart:0,ptsTot:0,vic:0,pts:[]};
			jugadores.push(jugador);
			$("#idJugador").val("");
			$("#idJugador").focus();
			rondas = 0;
			generarTH();
            almacenajeLocal();
		}
    }

/*
	Eventos  de botones
*/

    $('#listaJugadores').on('click','.btnJugador',function(){
        let elJugador = $(this).data('jugador');
        quitarJugador(elJugador);
    });

    $('#listaJugadores').on('change','.puntos',function(){
        let elJugador = $(this).data('puntos');
        calculaPuntos(elJugador);
    });
    $('#listaJugadores').on('keyup','.puntos',function(){
        let elJugador = $(this).data('puntos');
        console.log(elJugador);
        calculaPuntos(elJugador);
    });
    $('#listaJugadores').on('focus','.puntos',function(){
        $(this).trigger('select');
    });
    $('#listaJugadores').on('click','.puntos',function(){
        $(this).trigger('select');
    });

    $("#btnReiniciar").on('click',function () {
        reiniciar();
	});

    $("#btnJugador").on('click',function () {
		nuevoJugador();
	});

    $("#btnPartida").on('click',function () {
        nuevaPartida();
	});

    $("#btnRonda").on('click',function () {
		nuevaRonda();
	});

    $('#btnColor').on('click',function(){
        modoColor();
    });

/*
	Teclado de puntuación
*/
    const teclas = $('#teclas');
    $('#listaJugadores').on('click','.puntos',function(){
        teclas.data('jugador', $(this) );
        $('#teclasPantalla').text( $(this).val() );
        teclas.modal('show');
    });
    $('#teclas [data-valor]').on('click',function(){
        let elJugador = teclas.data('jugador');
        let temp = $('#teclasPantalla').text();
        temp += $(this).data('valor');
        $('#teclasPantalla').text(temp);
    });
    $('#teclas .btn-borrar').on('click',function(){
        let temp = $('#teclasPantalla').text();
        $('#teclasPantalla').text( temp.slice(0,-1) );
    });
    $('#teclas .btn-cerrar').on('click',function(){
        let elJugador = teclas.data('jugador');
        elJugador.val( parseInt( $('#teclasPantalla').text() ) );
        calculaPuntos(elJugador.data('puntos'));
        teclas.modal('hide');
        $('#teclasPantalla').text('');
    });

/*
	Carga de datos
*/

    if (window.localStorage.getItem("DadosZombie") !== null) {
        let datosDZ = window.localStorage.getItem("DadosZombie");
        datosDZ = JSON.parse(datosDZ);
        jugadores = datosDZ.jugadores;
        if (jugadores.length > 0) {
            console.table(jugadores, typeof jugadores);
            rondas = datosDZ.rondas;
            console.log(rondas, typeof rondas);
            generarTH();
            for(let r=1; r<=rondas; r++) {
                let puntos = [];
                $.each(jugadores, function (i,v) {
                    puntos[i] = v.pts[r]
                });
                nuevaRonda(r,puntos);
            }
            
        } else {
             $('#btnConfiguracion').trigger('click');
        }
        if ( !datosDZ.color ) {
            $('#btnColor').trigger('click');
        }
    } else {
        $('#btnConfiguracion').trigger('click');
    }
});

