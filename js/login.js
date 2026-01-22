$(function(){
  seedIfEmpty();

  // Credenciales mock
  const USER = "alke";
  const PASS = "1234";

  $("#loginForm").on("submit", function(e){
    e.preventDefault();
    const u = $("#user").val().trim();
    const p = $("#pass").val().trim();

    if(u === USER && p === PASS){
      setLoggedIn();
      window.location.href = "menu.html";
    }else{
      $("#msg").removeClass("d-none").text("Credenciales inválidas. Prueba: alke / 1234");
      $("#loginCard").effect ? $("#loginCard").effect("shake") : null;
    }
  });
});
