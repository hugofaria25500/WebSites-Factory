import { mailtoUrl, telUrl, whatsappUrl } from './contact-links';

describe('contact links', () => {
  it('builds a tel: link without spaces', () => {
    expect(telUrl('+351 210 000 000')).toBe('tel:+351210000000');
  });

  it('builds a WhatsApp link with only digits', () => {
    expect(whatsappUrl('+351 910 000 000')).toBe('https://wa.me/351910000000');
  });

  it('prefills the WhatsApp message, encoded', () => {
    expect(whatsappUrl('351910000000', 'Olá! Uma marcação?')).toBe(
      'https://wa.me/351910000000?text=Ol%C3%A1!%20Uma%20marca%C3%A7%C3%A3o%3F',
    );
  });

  it('builds a mailto: link, with an optional subject', () => {
    expect(mailtoUrl('geral@example.pt')).toBe('mailto:geral@example.pt');
    expect(mailtoUrl('geral@example.pt', 'Pedido de informação')).toBe(
      'mailto:geral@example.pt?subject=Pedido%20de%20informa%C3%A7%C3%A3o',
    );
  });
});
