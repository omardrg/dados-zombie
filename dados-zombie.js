$(function(){
/*
	En el array de jugadores, cada posición es un subarray:
	[0] = Nombre
	[1] = puntos de partida
	[2] = puntos totales
	[3] = victorias
*/
    var jugadores = [];
    var rondas = 0;

    function generarTH(){
        var txtHtml = `<table class="table table-bordered border-secondary bg-transparent">
                            <thead class="bg-transparent">
                                <tr>
                                    <th class="fs-6  bg-transparent">Jgds</th>`;
        $.each(jugadores, function (i,v) {
            txtHtml += `<th class="text-center">${jugadores[i][0].toUpperCase()} <button class="btn btn-secondary rounded-circle btn-sm btnJugador" data-jugador="${i}"><i class="fas fa-minus"></i></button></th>`;
        });
        txtHtml += `</tr>
                    <tr>
                        <th class="fs-6 bg-transparent">Mrcdr</th>`;
        $.each(jugadores, function (i,v) {
            txtHtml += `<th class="fs-6 bg-transparent text-center">
                            <span id="v_j_${i}">V:${jugadores[i][3]}</span>
                            -
                            <span id="pt_j_${i}">PT:${jugadores[i][2]}</span>
                        </th>`;
        });
        txtHtml += `</tr>
                    <tr>
                        <th class="fs-6 bg-transparent">Rnds</th>`;
        $.each(jugadores, function (i,v) {
            txtHtml += `<th class="bg-transparent text-center">
                            <span id="j_${i}">${jugadores[i][1]}</span>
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
    }

    $('#listaJugadores').on('click','.btnJugador',function(){
        let elJugador = $(this).data('jugador');
        quitarJugador(elJugador);
    });

    function calculaPuntos(jug){
        let puntos = 0;
        for(i=1;i<=rondas;i++){
            puntos += parseInt( $("#j_"+jug+"_"+i).val() );
        }
        jugadores[jug][1] = puntos;
        $("#j_"+jug).html(puntos);
    }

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

    $("#btnReiniciar").on('click',function () {
		jugadores = [];
		rondas = 0;
		$("#listaJugadores").html("");
	});

    $("#btnJugador").on('click',function () {
		let nombre = $("#idJugador").val();
		if (nombre != "") {
			jugadores.push([nombre,0,0,0]);
			$("#idJugador").val("");
			$("#idJugador").focus();
			rondas = 0;
			generarTH();
		}
	});

    $("#btnPartida").on('click',function () {
		var ganador = "-1";
		var puntos = "-1"
		$.each(jugadores, function (i,v) {
			if (jugadores[i][1] > puntos){
				ganador = i;
				puntos = jugadores[i][1];
			}
			jugadores[i][2] += jugadores[i][1];
			jugadores[i][1] = 0;
		});
		jugadores[ganador][3] += 1;
		rondas = 0;
		generarTH();
	});

    $("#btnRonda").on('click',function () {
		rondas++;
		let txtHtml = `<tr> 
                        <td class="bg-transparent">${rondas}</td>`;
		$.each(jugadores, function (i,v) {
			txtHtml += `<td class="bg-transparent">    
                            <input type="number" id="j_${i}_${rondas}" value="0" data-puntos="${i}" data-jugador="{" class="form-control puntos bg-body bg-opacity-50">      
                        </td>`;
		})
		txtHtml += `</tr>`;
		$("#cuerpoTabla").append(txtHtml);
	});

    $('#btnColor').on('click',function(){
        let tema = ($('html').attr('data-bs-theme') == 'light')?'dark':'light';
        $('html').attr('data-bs-theme',tema);
        $('button').not('.btn-secondary').toggleClass(['btn-outline-dark','btn-outline-light']);
    });

    $('#btnConfiguracion').trigger('click');
});

