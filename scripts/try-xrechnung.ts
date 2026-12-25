import {escapeXml, formatCents, lineTotalCents, vatCents, addressXml, lineXml} from "../lib/xrechnung.ts";

const line= {description: "Website design", quantity: 10, unitPriceCents: 8000, vatRate: 19};
const net= lineTotalCents(line);
const vat= vatCents(net, line.vatRate);

console.log(formatCents(net), "expected 800.00");
console.log(formatCents(vat), "expected 152.00");
console.log(formatCents(net + vat), "expected 952.00");
console.log(formatCents(5), "expected 0.05");
console.log(escapeXml("Müller & Söhne <GmbH>"), "expected Müller &amp; Söhne &lt;GmbH&gt;");

const buyer={
    name: "Müller & Söhne",
    street: "Weg 5 & 6",
    postalCode: "01067",
    city: "Dresden",
    countryCode: "DE",
    email: "einkauf@example.org",
};

console.log(addressXml(buyer));

console.log(lineXml(line, 0));