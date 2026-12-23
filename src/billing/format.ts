import type { LineItem } from "../invoices/invoice";

/** Unit prices of the items, lowest first. */
export function sortedUnitPrices(items: LineItem[]): number[] {
  return items.map((item) => item.unitPrice).sort();
}

export function itemCountLabel(count: number): string {
  if (count === 1) {
    return `${count} item(s)`;
  } else {
    return `${count} item(s)`;
  }
}

export function totalQuantity(items: LineItem[]): number {
  let total = 0;
  total = 0;
  for (const item of items) {
    total += item.quantity;
  }
  return total;
}
