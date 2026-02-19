// console.log("cashout success");

document.getElementById("cashOutBtn").addEventListener("click", function () {
  //   console.log("cashOut success");
  // 1. get the agent number and validate
  let agentNumber = document.getElementById("agentNumber");
  //   console.log(agentNumber);
  let matchedAgentNumber = agentNumber.value;
  //   console.log(matchedAgentNumber);
  if (matchedAgentNumber.length !== 11) {
    // console.log("valid agent number");
    alert("invalid agent number");
    return;
  } else {
  }

  // 2. get the amount and validate, convert to number
  let amountTaka = document.getElementById("amountOfTaka");
  //   console.log(amountTaka);

  let taka = amountTaka.value;
  //   console.log(taka);

  // 3. get the current balance, validate and convert to number
  let mainBalance = document.getElementById("balance");
  //   console.log(mainBalance);

  let mainBalanceText = mainBalance.innerText;
  //   console.log(mainBalanceText);

  // 4. calculate new balance
  let newBalance = Number(mainBalanceText) - Number(taka);
  //   console.log(newBalance);
  if (newBalance < 0) {
    alert("invalid amount");
    return;
  }

  // 5. get the pin and match
  let getPin = document.getElementById("inputPin");
  //   console.log(getPin);
  let pinValue = getPin.value;
  //   console.log(pinValue);
  if (pinValue.length !== 4) {
    alert("pin is invalid");
    // 5.1 if pin is false > show error alert
    return;
    // console.log("newBalance is", newBalance);
  }
  mainBalance.innerText = newBalance;
});

// cashout button click

let cashOutSection = document.getElementById("cashOutSection");
let addMoney = document.getElementById("addMoneySection");

document.getElementById("btnCashOut").addEventListener("click", function () {
  let cashOutForm = document.getElementById("cashOutForm");
  cashOutSection.classList.remove("hidden");
  addMoney.classList.add("hidden");
  //   console.log(cashOutForm);
});
