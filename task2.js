let mobile = {
    brand: "Samsung",
    price: 25000
};

let charger = {
    type: "Fast Charger",
    warranty: "1 Year"
};

// Merge objects
let cartDetails = {
    ...mobile,
    ...charger,
    deliveryDate: "20-May-2026"
};

console.log(cartDetails);