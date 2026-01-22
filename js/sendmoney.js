$(function(){
  requireAuth();

  $("#balance").text(moneyCLP(getBalance()));
  loadContacts();

  // Autocomplete simple con jQuery UI (si no carga, igual funciona sin eso)
  try{
    const names = getContacts().map(c => c.name);
    $("#searchContact").autocomplete({ source: names });
  }catch(e){}

  $("#addContactForm").on("submit", function(e){
    e.preventDefault();
    const name = $("#newName").val().trim();
    const account = $("#newAccount").val().trim();

    if(!name || !account){
      flash("Completa nombre y cuenta.", "danger");
      return;
    }

    const contacts = getContacts();
    contacts.push({ name, account });
    setContacts(contacts);

    $("#newName").val("");
    $("#newAccount").val("");
    loadContacts();

    flash("Contacto agregado ✅", "success");
    $("#addContactCard").slideUp(80).slideDown(80);
  });

  $("#sendForm").on("submit", function(e){
    e.preventDefault();

    const to = $("#contactSelect").val();
    const amount = Number($("#amount").val());

    if(!to){
      flash("Selecciona un contacto.", "danger");
      return;
    }
    if(!Number.isFinite(amount) || amount <= 0){
      flash("Ingresa un monto válido.", "danger");
      return;
    }

    const bal = getBalance();
    if(amount > bal){
      flash("Saldo insuficiente ❌", "danger");
      return;
    }

    const newBal = bal - amount;
    setBalance(newBal);

    addTransaction({
      type: "Envío",
      amount: -amount,
      detail: `Transferencia a ${to}`,
      date: nowISO()
    });

    $("#balance").text(moneyCLP(newBal));
    $("#amount").val("");
    flash("Transferencia realizada ✅", "success");
    $("#sendCard").fadeOut(120).fadeIn(120);
  });

  $("#btnLogout").on("click", logout);

  function loadContacts(){
    const contacts = getContacts();
    const $sel = $("#contactSelect");
    $sel.empty();
    $sel.append(`<option value="">-- Selecciona --</option>`);
    contacts.forEach(c => {
      $sel.append(`<option value="${c.name}">${c.name} (${c.account})</option>`);
    });

    // refresca fuente autocomplete
    try{
      $("#searchContact").autocomplete("option", "source", contacts.map(c => c.name));
    }catch(e){}
  }

  function flash(text, kind){
    $("#alertBox").html(`<div class="alert alert-${kind}">${text}</div>`);
  }
});
