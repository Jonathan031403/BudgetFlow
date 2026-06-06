const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");

const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");

const addBtn = document.getElementById("addBtn");
const transactionsList = document.getElementById("transactions");

let transactions =
    JSON.parse(localStorage.getItem("transactions")) || [];

const ctx = document.getElementById("myChart");

const chart = new Chart(ctx, {
    type: "doughnut",
    data: {
        labels: ["Ingresos", "Gastos"],
        datasets: [{
            data: [0, 0]
        }]
    },
    options: {
        responsive: true
    }
});

function save() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

function update() {

    transactionsList.innerHTML = "";

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach((item, index) => {

        if(item.type === "income"){
            totalIncome += item.amount;
        }else{
            totalExpense += item.amount;
        }

        const li = document.createElement("li");
        li.className = item.type;

        li.innerHTML = `
            <span>
                ${item.type === "income" ? "🟢" : "🔴"}
                ${item.description}
                <br>
                <strong>$${item.amount.toLocaleString()}</strong>
            </span>

            <button class="delete" onclick="remove(${index})">
                X
            </button>
        `;

        transactionsList.appendChild(li);

    });

    balance.innerText =
        "$" + (totalIncome - totalExpense).toLocaleString();

    income.innerText =
        "+$" + totalIncome.toLocaleString();

    expense.innerText =
        "-$" + totalExpense.toLocaleString();

    chart.data.datasets[0].data =
        [totalIncome, totalExpense];

    chart.update();

    save();
}

addBtn.addEventListener("click", () => {

    if(
        description.value.trim() === "" ||
        amount.value === ""
    ){
        alert("Completa todos los campos");
        return;
    }

    transactions.push({
        description: description.value,
        amount: Number(amount.value),
        type: type.value
    });

    description.value = "";
    amount.value = "";

    update();

});

function remove(index){
    transactions.splice(index,1);
    update();
}

document
.getElementById("clearBtn")
.addEventListener("click",()=>{

    if(confirm("¿Eliminar todos los movimientos?")){
        transactions = [];
        update();
    }

});

document
.getElementById("themeBtn")
.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

});

update();