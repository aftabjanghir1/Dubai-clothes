import type { CartItem, CheckoutDetails } from "@/src/types";

export const WHATSAPP_NUMBER = "923137346568";
export const formatPKR = (amount: number) =>
  new Intl.NumberFormat("en-PK", { style: "currency", currency: "PKR", maximumFractionDigits: 0 }).format(amount);

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildCartMessage(items: CartItem[]) {
  const lines = items.map((item, index) =>
    `${index + 1}. ${item.product.name}\n   Size: ${item.size}\n   Color: ${item.color}\n   Quantity: ${item.quantity}\n   Unit price: ${formatPKR(item.product.price)}\n   Line total: ${formatPKR(item.product.price * item.quantity)}`
  );
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  return `Hello New Milli Foot Wear!\n\nI would like to place an order.\n\nProducts:\n\n${lines.join("\n\n")}\n\nTotal: ${formatPKR(total)}\n\nPlease confirm availability and delivery details.`;
}

export function buildCheckoutMessage(items: CartItem[], details: CheckoutDetails) {
  return `${buildCartMessage(items)}\n\nCash on Delivery request\n\nCustomer: ${details.fullName}\nPhone: ${details.phone}\nWhatsApp: ${details.whatsapp || "Not provided"}\nDelivery address: ${details.address}\nCity: ${details.city}\nAdditional notes: ${details.notes || "None"}\n\nPlease confirm this request and delivery details.`;
}
