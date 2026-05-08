(function(){
    $(".fondo").fadeTo(5005, 1) 
    $("#btnEntrar").hide()
    $("img").hide()
   

gsap.registerPlugin(ScrambleTextPlugin)

gsap.to("#lblTitulo,#lblSubTitulo", {
    duration: 3.0, 
    scrambleText: "{original}",
    onComplete: function(){
        $("#btnEntrar").fadeIn()
        $("img").fadeIn()
        $(".fondo").fadeIn()
    }
})





}());



