export type InvoiceLine={
    description: string;
    quantity: number;
    unitPriceCents: number;
    vatRate: number;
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

export function escapeXml(text: string): string{
    return text
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
};

export type Party={
    name: string;
    street: string;
    postalCode: string;
    city:string;
    countryCode: string;
    email: string;
};

export function addressXml(party: Party): string{
    return `<cac:PostalAddress>
            <cbc:StreetName>${escapeXml(party.street)}</cbc:StreetName>
            <cbc:CityName>${escapeXml(party.city)}</cbc:CityName>
            <cbc:PostalZone>${escapeXml(party.postalCode)}</cbc:PostalZone>
            <cac:Country><cbc:IdentificationCode>${escapeXml(party.countryCode)}</cbc:IdentificationCode></cac:Country>
            </cac:PostalAddress>`;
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