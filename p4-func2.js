var list = [{
        name: "Double Cheeseburger",
        qty: 1,
        uprice: 8.50
    },
    {
        name: "French Fries",
        qty: 1,
        uprice: 4.25
    },
    {
        name: "Lemon-Mint Sparkler",
        qty: 1,
        uprice: 2.50
    },
    {
        name: "Spicy Mustard Dip",
        qty: 1,
        uprice: 0.75
    },
    {
        name: "Pesto Penne",
        qty: 1,
        uprice: 12.00
    },
];

function CheckOut() {
    return {
        order: list,
        totalPrice: 28.00
    };
}

function checkDiscount() {
    var totalPrice = CheckOut().totalPrice;

    if (totalPrice > 20) {
        console.log("a discount has been applied to you");
        return totalPrice * 0.8;
    }

    return totalPrice;
}


function printInvoice() {
    var customerOrder = CheckOut();
    var discount = checkDiscount();

    return {
        CheckOut: customerOrder,
        checkDiscount: discount,
        totalPrice: customerOrder.totalPrice
    }

}



console.log("------ INVOICE ------");
console.log("Items:");
console.log(CheckOut().order[0].name + "   *   " + CheckOut().order[0].qty + "      " + CheckOut().order[0].uprice + " $" );
console.log(CheckOut().order[1].name + "          *   " + CheckOut().order[1].qty + "      " + CheckOut().order[1].uprice + " $" );
console.log(CheckOut().order[2].name + "   *   " + CheckOut().order[2].qty + "      " + CheckOut().order[2].uprice + " $" );
console.log(CheckOut().order[3].name + "     *   " + CheckOut().order[3].qty + "      " + CheckOut().order[3].uprice + " $" );
console.log(CheckOut().order[4].name + "           *   " + CheckOut().order[4].qty + "      " + CheckOut().order[4].uprice + " $" );
console.log("----------------------------------------------------------");
console.log("Subtotal:" + CheckOut().totalPrice + " $");
console.log("Total after discount:" + printInvoice().checkDiscount + " $");

