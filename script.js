// Cotação de moedas do dia 
const USD = 5.35
const EUR = 6.28
const GBP = 7.25

//Obtendo os elementos do Formulário
const form = document.querySelector('form')
const amount = document.getElementById('amount')
const currency = document.getElementById('currency')
const footer = document.querySelector('main footer')
const description = document.getElementById('description')
const result = document.getElementById('res')

//Manipulando o input amount para só receber números
amount.addEventListener("input", () => {
    const hasCharactersRegex = /\D+/g
    amount.value = amount.value.replace(hasCharactersRegex, "")
})

//Captando o evento de submit (enviar) do Formulário 
form.onsubmit = (event) => {
    event.preventDefault()

    switch(currency.value){
        case "USD":
            converterCurrency(amount.value, USD, "US$")
            break
        case "EUR":
            converterCurrency(amount.value, EUR, "€")
            break
        case "GBP":
            converterCurrency(amount.value, GBP, "£")
            break
    }
}

//Função para converter a moeda 
function converterCurrency(amount, price, symbol) {
    try {
        const result = (amount / price).toFixed(2)
        //Exibindo a cotoção da moeda selecionada
       description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`

       //Calcula o total 
       let total = amount * price
       
       if(isNaN(total)) {
        return alert("Por favor, digite o valor corretamente para converter.")
       }

       //Formatar o valor total 
       total = formatCurrencyBRL(total).replace("R$", "")
        
       //Exibi o resultado total
       res.textContent = `${total} Reais`
       
        footer.classList.add("show-result")
        
    } catch(error) {
        footer.classList.remove("show-result")
        alert("Não foi possível converter, tente novamente mais tarde")
    }
}

//Formata a moeda em Real Brasileiro
function formatCurrencyBRL(value){
    //Converte para número para utilizar o toLocaleString para formatar no padrão BRL
    return Number(value).toLocaleString("pt-Br", {
        style: "currency",
        currency: "BRL"
    })
}