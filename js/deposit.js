$(function(){
  requireAuth();

  $("#balance").text(moneyCLP(getBalance()));

  $("#depositForm").on("submit", function(e){
    e.preventDefault();

    const amount = Number($("#amount").val());
    if(!Number.isFinite(amount) || amount <= 0){
      showAlert("Ingresa un monto válido.", "danger");
      return;
    }

    const newBal = getBalance() + amount;
    setBalance(newBal);

    addTransaction({
      type: "Depósito",
      amount,
      detail: "Depósito de fondos",
      date: nowISO()
    });

    $("#balance").text(moneyCLP(newBal));
    $("#amount").val("");

    showAlert("Depósito realizado con éxito ✅", "success");
    $("#depositCard").fadeOut(120).fadeIn(120);
  });

  $("#btnLogout").on("click", logout);

  function showAlert(text, kind){
    $("#alertBox").html(`<div class="alert alert-${kind}">${text}</div>`);
  }
});
