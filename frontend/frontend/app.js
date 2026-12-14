function placeOrder() {

    const burger = Number(document.getElementById("burger").value);
    const fries = Number(document.getElementById("fries").value);
    const chicken = Number(document.getElementById("chicken").value);

    const burgerTotal = burger * 120;
    const friesTotal = fries * 60;
    const chickenTotal = chicken * 150;

    const subtotal =
        burgerTotal +
        friesTotal +
        chickenTotal;

    document.getElementById("summary").innerHTML = `
        <h2>Order Summary</h2>

        <p>Burgers (${burger}) = ₱${burgerTotal}</p>

        <p>Fries (${fries}) = ₱${friesTotal}</p>

        <p>Chicken Meals (${chicken}) = ₱${chickenTotal}</p>

        <hr>

        <h3>Total Amount: ₱${subtotal}</h3>
    `;
}
