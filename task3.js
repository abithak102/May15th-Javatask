function orderFood(...items) {

    console.log("Total items ordered:", items.length);

    console.log("First item:", items[0]);

    console.log("Last item:", items[items.length - 1]);
}

orderFood("Pizza", "Burger", "Pasta", "Juice");