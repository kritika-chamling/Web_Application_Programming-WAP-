// Named Export: Just the tax rate variable
export const taxRate = 0.13; 

// Named Export: A helper function
export function calculateTax(price) {
    return price * taxRate;
}

// Default Export: The main logic for the final bill
export default function getFinalPrice(price) {
    const shipping = 50; // Flat shipping fee
    return price + calculateTax(price) + shipping;
}
