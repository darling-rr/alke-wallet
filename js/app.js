// app.js: "backend" simulado con localStorage

const STORAGE_KEYS = {
  balance: "alke_balance",
  contacts: "alke_contacts",
  transactions: "alke_transactions",
  session: "alke_session"
};

function moneyCLP(n){
  return new Intl.NumberFormat("es-CL", { style:"currency", currency:"CLP" }).format(n);
}

function nowISO(){
  return new Date().toISOString();
}

function seedIfEmpty(){
  if(localStorage.getItem(STORAGE_KEYS.balance) === null){
    localStorage.setItem(STORAGE_KEYS.balance, JSON.stringify(150000)); // saldo inicial
  }
  if(localStorage.getItem(STORAGE_KEYS.contacts) === null){
    localStorage.setItem(STORAGE_KEYS.contacts, JSON.stringify([
      { name:"Mamá", account:"001-123456" },
      { name:"Pololo", account:"002-987654" },
      { name:"Amiga Vale", account:"003-456789" }
    ]));
  }
  if(localStorage.getItem(STORAGE_KEYS.transactions) === null){
    localStorage.setItem(STORAGE_KEYS.transactions, JSON.stringify([]));
  }
}

function getBalance(){
  seedIfEmpty();
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.balance));
}

function setBalance(value){
  localStorage.setItem(STORAGE_KEYS.balance, JSON.stringify(value));
}

function getContacts(){
  seedIfEmpty();
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.contacts));
}

function setContacts(list){
  localStorage.setItem(STORAGE_KEYS.contacts, JSON.stringify(list));
}

function getTransactions(){
  seedIfEmpty();
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.transactions));
}

function addTransaction(tx){
  const list = getTransactions();
  list.unshift(tx); // última primero
  localStorage.setItem(STORAGE_KEYS.transactions, JSON.stringify(list.slice(0, 50)));
}

function isLoggedIn(){
  return localStorage.getItem(STORAGE_KEYS.session) === "true";
}

function requireAuth(){
  if(!isLoggedIn()){
    window.location.href = "login.html";
  }
}

function logout(){
  localStorage.setItem(STORAGE_KEYS.session, "false");
  window.location.href = "login.html";
}

function setLoggedIn(){
  localStorage.setItem(STORAGE_KEYS.session, "true");
}
