// console.log("login active");

document.getElementById("loginBtn").addEventListener("click", function () {
  //   console.log("login clicked");
  // 1. get number input
  let inputNumber = document.getElementById("numInput");
  let mobileNumber = inputNumber.value;
  //   console.log(mobileNumber);
  let inputPin = document.getElementById("inputPin");
  //   console.log(inputPin);
  let pinNumber = inputPin.value;
  //   console.log(pinNumber);

  // condition check: matched pin and mobile number
  if (mobileNumber.length === 11 && pinNumber.length === 4) {
    // console.log("login success");
    alert("login success");
    // window.location.replace("/home.html");
    window.location.assign("/home.html");
  } else {
    alert("login failed");
    return;
  }
});
