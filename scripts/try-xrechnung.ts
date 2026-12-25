import {escapeXml, formatCents, lineTotalCents, vatCents, netTotalCents, addressXml, buyerXml, sellerXml, lineXml} from "../lib/xrechnung.ts";

const line= {description: "Website design", quantity: 10, unitPriceCents: 8000, vatRate: 19};
const hosting = {description: "Hosting", quantity: 3, unitPriceCents: 1550, vatRate: 19};
const net= lineTotalCents(line);
const vat= vatCents(net, line.vatRate);


console.log(formatCents(net), "expected 800.00");
console.log(formatCents(vat), "expected 152.00");
console.log(formatCents(net + vat), "expected 952.00");
console.log(formatCents(5), "expected 0.05");
console.log(escapeXml("Müller & Söhne <GmbH>"), "expected Müller &amp; Söhne &lt;GmbH&gt;");

console.log(formatCents(netTotalCents([line, hosting])), "expected 846.50");

const buyer={
    name: "Müller & Söhne",
    street: "Weg 5 & 6",
    postalCode: "01067",
    city: "Dresden",
    countryCode: "DE",
    email: "einkauf@example.org",
};

const seller={
    name: "Max Mustermann GmbH",
    street: "Musterstraße 1",
    postalCode: "01069",
    city: "Dresden",
    countryCode: "DE",
    email: "verkauf@example.com",
    phone: "+49 123 456789",
    contactName: "Max Mustermann",
    vatId: "DE987654321",
};

console.log(addressXml(buyer));
console.log(lineXml(line, 0));
console.log(buyerXml(buyer));
console.log(sellerXml(seller));