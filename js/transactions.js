$(function(){
  requireAuth();

  $("#balance").text(moneyCLP(getBalance()));
  render();

  $("#btnClear").on("click", function(){
    localStorage.setItem("alke_transactions", JSON.stringify([]));
    render();
  });

  $("#btnLogout").on("click", logout);

  function render(){
    const list = getTransactions();
    const $tbody = $("#txBody");
    $tbody.empty();

    if(list.length === 0){
      $tbody.append(`<tr><td colspan="4" class="text-muted">Sin transacciones todavía.</td></tr>`);
      return;
    }

    list.forEach(tx => {
      const d = new Date(tx.date);
      const dateStr = d.toLocaleString("es-CL");
      const amountStr = moneyCLP(tx.amount);
      const badge = tx.type === "Depósito" ? "badge-soft" : "bg-danger";

      $tbody.append(`
        <tr>
          <td>${dateStr}</td>
          <td><span class="badge ${badge}">${tx.type}</span></td>
          <td>${tx.detail}</td>
          <td class="text-end">${amountStr}</td>
        </tr>
      `);
    });
  }
});
