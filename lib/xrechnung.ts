
export type InvoiceLine={
    description: string;
    quantity: number;
    unitPriceCents: number;
    vatRate: number;
};

export type Party={
    name: string;
    street: string;
    postalCode: string;
    city:string;
    countryCode: string;
    email: string;
};

export type Seller = Party & {
    vatId: string;
    phone: string;
    contactName: string;    
};

export function formatCents(cents: number): string{
    const euros = cents / 100;
    return euros.toFixed(2);
}

export function lineTotalCents(line: InvoiceLine): number{
    return Math.round(line.quantity * line.unitPriceCents);
}

export function vatCents(netCents: number, vatRate: number){
    return Math.round(netCents * vatRate / 100);
}

export function netTotalCents(lines: InvoiceLine[]): number{
    return lines.reduce((sum, line) => sum + lineTotalCents(line), 0);
};


export function escapeXml(text: string): string{
    return text
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
};

export function formatDate(date: Date): string {
    return date.toISOString().slice(0, 10);
}

export function grossTotalCents(lines: InvoiceLine[], vatRate: number): number{
    const net= netTotalCents(lines);
    const vat= vatCents(net, vatRate);
    const gross= net + vat;
    return gross;
}

export function formatEuro(cents: number): string {
    return new Intl.NumberFormat("de-DE", {style: "currency", currency: "EUR"}).format(cents / 100);
}


export type Invoice={
    number: string;
    issueDate: string;
    dueDate: string;
    deliveryDate: string;
    buyerReference: string;
    iban: string;
    vatRate: number;
    seller: Seller;
    buyer: Party;
    lines: InvoiceLine[];
};


export function addressXml(party: Party): string{
    return `<cac:PostalAddress>
            <cbc:StreetName>${escapeXml(party.street)}</cbc:StreetName>
            <cbc:CityName>${escapeXml(party.city)}</cbc:CityName>
            <cbc:PostalZone>${escapeXml(party.postalCode)}</cbc:PostalZone>
            <cac:Country><cbc:IdentificationCode>${escapeXml(party.countryCode)}</cbc:IdentificationCode></cac:Country>
            </cac:PostalAddress>`;
        };

export function buyerXml(party: Party): string{
    return `<cac:AccountingCustomerParty>
    <cac:Party>
      <cbc:EndpointID schemeID="EM">${escapeXml(party.email)}</cbc:EndpointID>
      ${addressXml(party)}
      <cac:PartyLegalEntity><cbc:RegistrationName>${escapeXml(party.name)}</cbc:RegistrationName></cac:PartyLegalEntity>
    </cac:Party>
  </cac:AccountingCustomerParty>`;
        };

export function sellerXml(seller: Seller): string {
    return `<cac:AccountingSupplierParty>
    <cac:Party>
      <cbc:EndpointID schemeID="EM">${escapeXml(seller.email)}</cbc:EndpointID>
      ${addressXml(seller)}
      <cac:PartyTaxScheme>
        <cbc:CompanyID>${escapeXml(seller.vatId)}</cbc:CompanyID>
        <cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme>
      </cac:PartyTaxScheme>
      <cac:PartyLegalEntity><cbc:RegistrationName>${escapeXml(seller.name)}</cbc:RegistrationName></cac:PartyLegalEntity>
      <cac:Contact>
        <cbc:Name>${escapeXml(seller.contactName)}</cbc:Name>
        <cbc:Telephone>${escapeXml(seller.phone)}</cbc:Telephone>
        <cbc:ElectronicMail>${escapeXml(seller.email)}</cbc:ElectronicMail>
      </cac:Contact>
    </cac:Party>
  </cac:AccountingSupplierParty>`;
};

export function lineXml(line: InvoiceLine, index: number): string{
    return `<cac:InvoiceLine>
    <cbc:ID>${index + 1}</cbc:ID>
    <cbc:InvoicedQuantity unitCode="HUR">${line.quantity}</cbc:InvoicedQuantity>
    <cbc:LineExtensionAmount currencyID="EUR">${formatCents(lineTotalCents(line))}</cbc:LineExtensionAmount>
    <cac:Item>
      <cbc:Name>${escapeXml(line.description)}</cbc:Name>
      <cac:ClassifiedTaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>${line.vatRate}</cbc:Percent>
        <cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme>
      </cac:ClassifiedTaxCategory>
    </cac:Item>
    <cac:Price><cbc:PriceAmount currencyID="EUR">${formatCents(line.unitPriceCents)}</cbc:PriceAmount></cac:Price>
  </cac:InvoiceLine>`
};

export function totalsXml(lines: InvoiceLine[], vatRate: number): string{
    const net = netTotalCents(lines);
    const vat = vatCents(net, vatRate);
    const gross = grossTotalCents(lines, vatRate);
    return `<cac:TaxTotal>
    <cbc:TaxAmount currencyID="EUR">${formatCents(vat)}</cbc:TaxAmount>
    <cac:TaxSubtotal>
      <cbc:TaxableAmount currencyID="EUR">${formatCents(net)}</cbc:TaxableAmount>
      <cbc:TaxAmount currencyID="EUR">${formatCents(vat)}</cbc:TaxAmount>
      <cac:TaxCategory>
        <cbc:ID>S</cbc:ID>
        <cbc:Percent>${vatRate}</cbc:Percent>
        <cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme>
      </cac:TaxCategory>
    </cac:TaxSubtotal>
  </cac:TaxTotal>

  <cac:LegalMonetaryTotal>
    <cbc:LineExtensionAmount currencyID="EUR">${formatCents(net)}</cbc:LineExtensionAmount>
    <cbc:TaxExclusiveAmount currencyID="EUR">${formatCents(net)}</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">${formatCents(gross)}</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">${formatCents(gross)}</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>`;
};

export function invoiceXml(invoice: Invoice): string{
    return `<?xml version="1.0" encoding="UTF-8"?>
<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2"
         xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2"
         xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:xeinkauf.de:kosit:xrechnung_3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>${escapeXml(invoice.number)}</cbc:ID>
  <cbc:IssueDate>${escapeXml(invoice.issueDate)}</cbc:IssueDate>
  <cbc:DueDate>${escapeXml(invoice.dueDate)}</cbc:DueDate>
  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>${escapeXml(invoice.buyerReference)}</cbc:BuyerReference>
  ${sellerXml(invoice.seller)}
  ${buyerXml(invoice.buyer)}
  <cac:Delivery><cbc:ActualDeliveryDate>${escapeXml(invoice.deliveryDate)}</cbc:ActualDeliveryDate></cac:Delivery>
  <cac:PaymentMeans>
    <cbc:PaymentMeansCode>58</cbc:PaymentMeansCode>
    <cac:PayeeFinancialAccount><cbc:ID>${escapeXml(invoice.iban)}</cbc:ID></cac:PayeeFinancialAccount>
  </cac:PaymentMeans>
  ${totalsXml(invoice.lines, invoice.vatRate)}
  ${invoice.lines.map(lineXml).join("\n  ")}
</Invoice>`;
}
