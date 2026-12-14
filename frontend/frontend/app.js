function placeOrder() {

    const burger = Number(
        document.getElementById("burger").value
    );

    const fries = Number(
        document.getElementById("fries").value
    );

    const chicken = Number(
        document.getElementById("chicken").value
    );

    const subtotal =
        (burger * 120) +
        (fries * 60) +
        (chicken * 150);

    document.getElementById("summary").innerHTML =
    `
    <h2>Order Summary</h2>

    <p>Burgers: ${burger}</p>
    <p>Fries: ${fries}</p>
    <p>Chicken Meals: ${chicken}</p>

    <h3>Total: ₱${subtotal}</h3>
    `;
}
