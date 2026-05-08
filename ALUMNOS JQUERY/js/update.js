(function () {

    var params = new URLSearchParams(window.location.search)
    var id = params.get('id')


    

    $.ajax({
        type: 'GET',
        url: `http://localhost:3000/alumnos/${id}`,
        dataType: 'json',


    })

        .done(function (data) {

            $("#nombre").val(data.Nombre);
            $("#apellido").val(data.Apellido);
            $("#edad").val(data.Edad);



        });

        

    $("#frmData").on("submit", function (e) {
        e.preventDefault()
        var formulario = $(this);
        var dataSerializada = formulario.serialize();

        const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
            confirmButton: "btn btn-success",
            cancelButton: "btn btn-danger"
        },
        buttonsStyling: false
    });
    swalWithBootstrapButtons.fire({
        title: "Esta Seguro?",
        text: "De editar el Alumno!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Si, Actualizalo!",
        cancelButtonText: "No, cancelar!",
        reverseButtons: true
    }).then((result) => {
        if (result.isConfirmed) {
            editar(id);
            
         
        } else if (
            /* Read more about handling dismissals below */
            result.dismiss === Swal.DismissReason.cancel
        ) {
            swalWithBootstrapButtons.fire({
                title: "Cancelar",
                text: "Se mantendran los datos actuales",
                icon: "error"
            });
        }
    });

        function editar(id){

        $.ajax({
            type: 'PATCH',
            url: `http://localhost:3000/alumnos/${id}`,
            data: dataSerializada,
            dataType: 'json',

        })
            .done(function (data) {
               
                   swalWithBootstrapButtons.fire({
               
                title: "Actualizado!",
                text: "Alumno a sido Actualizado.",
                icon: "success"
            });
            });
        }


        })

    


}());