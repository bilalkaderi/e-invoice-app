import {writeFileSync} from "node:fs";
import {escapeXml, formatCents, lineTotalCents, vatCents, netTotalCents, totalsXml, invoiceXml, addressXml, buyerXml, sellerXml, lineXml} from "../lib/xrechnung.ts";

const line= {description: "Website design", quantity: 10, unitPriceCents: 8000, vatRate: 19};
const hosting = {description: "Hosting", quantity: 3, unitPriceCents: 1550, vatRate: 19};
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
console.log(totalsXml([line, hosting], 19));

const invoice={
    number: "2026-0002",
    issueDate: "2026-12-25",
    dueDate: "2027-01-08",
    deliveryDate: "2026-12-22",
    buyerReference: "KUNDE-002",
    iban: "DE02120300000000202051",
    vatRate: 19,
    seller: seller,
    buyer: buyer,
    lines: [line, hosting],
};

writeFileSync("xrechnung/generated.xml", invoiceXml(invoice));
console.log("Saved xrechnung/generated.xml");
