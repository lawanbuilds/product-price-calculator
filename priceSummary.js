const productName = "Wireless Mechanical Keyboard";
const basePrice = 1200;
const discountPercent = 15;
const taxRate = 18;
const stockStatus = "in_stock"; // in_stock, limited, out_of_stock

function calculateDiscountedPrice(price, discount) {
  let discountAmount = (price * discount) / 100;
  return price - discountAmount;
}

function calculateTax(price, rate) {
  return (price * rate) / 100;
}

function calculateFinalPrice(price, discount, rate) {
  let afterDiscount = calculateDiscountedPrice(price, discount);
  let tax = calculateTax(afterDiscount, rate);
  return afterDiscount + tax;
}

function isFreeShipping(finalPrice) {
  if (finalPrice >= 500) {
    return "Free Shipping";
  }
  return "Shipping: Rs.49";
}

function getStockMessage(status) {
  switch (status) {
    case "in_stock":
      return "In Stock";
    case "limited":
      return "Limited Stock";
    case "out_of_stock":
      return "Out of Stock";
    default:
      return "Unknown Stock Status";
  }
}

let discountedPrice = calculateDiscountedPrice(basePrice, discountPercent);
let taxAmount = calculateTax(discountedPrice, taxRate);
let finalPrice = calculateFinalPrice(basePrice, discountPercent, taxRate);
let shippingInfo = isFreeShipping(finalPrice);
let stockMessage = getStockMessage(stockStatus);

console.log("=== Price & Discount Summary ===");
console.log("Product:", productName);
console.log("Base Price: Rs." + basePrice.toFixed(2));
console.log(
  `Discount (${discountPercent}%): Discounted Price = Rs.${discountedPrice.toFixed(2)}`,
);
console.log(
  `Tax (${taxRate}% on discounted price): Rs.${taxAmount.toFixed(2)}`,
);
console.log("Final Price: Rs." + finalPrice.toFixed(2));
console.log("Shipping:", shippingInfo);
console.log("Stock Status:", stockMessage);
