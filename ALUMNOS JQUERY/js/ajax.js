
(function () {

    $("#frmData").on("submit", function (e) {

        e.preventDefault()


        var formulario = $(this);
        var dataSerializada = formulario.serialize();


        $.ajax({
            type: 'POST',
            url: 'http://localhost:3000/alumnos',
            data: dataSerializada,
            dataType: 'json',

        })

            .done(function (data) {
                Swal.fire({
                    position: "top-end",
                    icon: "success",
                    title: "Alumno Guardado Correctamente",
                    showConfirmButton: false,
                    timer: 1500
                });
            })
            .fail(function (data) {
                console.log(data);
            })
            .always(function (data) {
                console.log(data);
            })


    });

   

     


})();