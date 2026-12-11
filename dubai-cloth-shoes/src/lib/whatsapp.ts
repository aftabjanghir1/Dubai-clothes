import type { CartLine, CustomerDetails, Product } from "@/src/types";
import { formatPKR } from "./format";
import { STORE, whatsappLink } from "./store-info";

export interface OrderItem {
  line: CartLine;
  product: Product;
}

function optionName(product: Product): string {
  return product.sizeLabel === "Fabric" ? "Fabric" : "Size";
}

function itemBlock(item: OrderItem, index: number): string {
  const { line, product } = item;
  const rows = [
    `${index + 1}. ${product.name}`,
    `   ${optionName(product)}: ${line.size}`,
    `   Color: ${line.color}`,
    `   Quantity: ${line.quantity}`,
    `   Price: ${formatPKR(product.price)}${line.quantity > 1 ? ` each (${formatPKR(product.price * line.quantity)})` : ""}`,
  ];
  return rows.join("\n");
}

export function orderTotal(items: OrderItem[]): number {
  return items.reduce((sum, i) => sum + i.product.price * i.line.quantity, 0);
}

/** Generates the pre-filled WhatsApp order message from real cart contents. */
export function buildOrderMessage(items: OrderItem[], customer?: CustomerDetails): string {
  const parts: string[] = [
    `Hello ${STORE.name}!`,
    "",
    customer ? "I want to place a Cash on Delivery order." : "I want to place an order.",
    "",
    "Products:",
    items.map(itemBlock).join("\n\n"),
    "",
    `Total: ${formatPKR(orderTotal(items))}`,
  ];

  if (customer) {
    parts.push(
      "",
      "Payment: Cash on Delivery",
      "",
      "Customer details:",
      `Name: ${customer.fullName.trim()}`,
      `Phone: ${customer.phone.trim()}`,
    );
    if (customer.whatsapp.trim()) parts.push(`WhatsApp: ${customer.whatsapp.trim()}`);
    parts.push(`City: ${customer.city.trim()}`, `Address: ${customer.address.trim()}`);
    if (customer.notes.trim()) parts.push(`Notes: ${customer.notes.trim()}`);
  }

  parts.push("", "Please confirm availability and delivery details.");
  return parts.join("\n");
}

export function orderLink(items: OrderItem[], customer?: CustomerDetails): string {
  return whatsappLink(buildOrderMessage(items, customer));
}

export function generalInquiryLink(): string {
  return whatsappLink(`Hello ${STORE.name}! I would like to know more about your shoes and clothing.`);
}
