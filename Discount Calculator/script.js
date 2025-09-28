function calculateDiscount() {
    let price = document.getElementById("price").value;
    let discount = document.getElementById("discount").value;
  
    if(price === "" || discount === ""){
      document.getElementById("result").innerText = "⚠️ Please enter values properly!";
      return;
    }
  
    let discountAmount = (price * discount) / 100;
    let finalPrice = price - discountAmount;
  
    document.getElementById("result").innerText =
      `Original Price: ${price}\nDiscount: ${discount}%\nFinal Price: ${finalPrice}`;
  }