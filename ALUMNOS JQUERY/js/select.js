(function () {




    function cargarAlumnos() {
        $.ajax({
            type: 'GET',
            url: 'http://localhost:3000/alumnos',
            dataType: 'json',

        })



            .done(function (data) {
                console.log(data)

                var content = "";

                content += '           <table class="table table-striped" id="tbData">   ';
                content += '              <thead>   ';
                content += '                  <tr>   ';
                content += '                      <td class="w50">ID</td>   ';
                content += '                      <td>Nombre</td>   ';
                content += '                      <td>Apellido</td>   ';
                content += '                      <td>Edad</td>   ';
                content += '                      <td class="w50">Actualizar</td>   ';
                content += '                      <td class="w50">Eliminar</td>   ';
                content += '                  </tr>   ';
                content += '              </thead>   ';



                content += '<tbody>            ';
                for (let i = 0; i < data.length; i++) {

                    content += '   <tr>         ';
                    content += '       <td>' + data[i].ID + '</td>      ';
                    content += '       <td>' + data[i].Nombre + '</td>     ';
                    content += '       <td>' + data[i].Apellido + '</td>    ';
                    content += '       <td>' + data[i].Edad + '</td>    ';
                    content += '       <td class=" text-center">    ';
                    content += '       <a href="edit.html?id=' + data[i].ID + '" class="btn btn-primary" ><i class="fa  fa-edit "> </i></a>     ';
                    content += '       </td>    ';
                    content += '       <td class=" text-center">      ';
                    content += '       <a href="" data-nombre="'+data[i].Nombre+'"  data-id="' + data[i].ID + '" class=" btnEliminar btn btn-danger"><i class="fa fa-trash "></i></a> ';
                    content += '       </td>      ';
                    content += '    </tr>         ';


                }
                content += '    </tbody>        ';
                content += ' </table>  ';

                $("#tbData").html(content)
            })
            .fail(function (data) {
                console.log(data);
            })
            .always(function (data) {
                console.log(data);
            })
    }

    cargarAlumnos()





    $("body").on("click", ".btnEliminar", function (e) {
        e.preventDefault()
        var id     = $(this).data("id")
        var nombre = $(this).data("nombre")


        Swal.fire({
            title: "Estas Seguro ?",
            text: "Que deseas borrar a: "+nombre,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Si, borrar!"
        }).then((result) => {
            if (result.isConfirmed) {

                borrarRegistro(id);
                
            }
        });


        function borrarRegistro(id){
           // var id = $(this).data("id")

        $.ajax({
            type: 'DELETE',
            url: `http://localhost:3000/alumnos/${id}`,
            dataType: 'json',
        })

            .done(function (data) {
                cargarAlumnos()

                  Swal.fire({
                    title: "Eliminar!",
                    text: nombre + " a sido Eliminado",
                    icon: "success"
                });

            });

          
        }

    });

     $("#btnRegresar").click(function (e) {

        e.preventDefault()
        Swal.fire({
           
            title: "Paguina Principal",
            text: "Seguro que desea ir a la paguina principal? ",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Si"
        }).then((result) => {
          
            if (result.isConfirmed) {
         window.location.href = "index.html"
                
            }
        });

    });

}());