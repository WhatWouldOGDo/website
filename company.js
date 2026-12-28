// Company details shown in the footer of every page.
// When the company is registered, put its number between the quotes. The line below it is then replaced.
const COMPANY_NUMBER = '17654491';
const PENDING = 'Application to register the company submitted to Companies House on 28 December 2026. The company number will be added in due course.';
const p = document.createElement('p');
p.style.margin = '10px 0 0';
p.textContent = COMPANY_NUMBER
  ? 'OG Consulting is a trading name of WHATWOULDOGDO LTD. Registered in England and Wales, company number ' + COMPANY_NUMBER + '. Registered office: 5 Brayford Square, London E1 0SG.'
  : PENDING;
const t = document.createElement('p');
t.style.margin = '10px 0 0';
t.textContent = 'Trading address: OG Consulting, 5 Brayford Square, London E1 0SG.';
document.querySelector('footer .w').append(t, p);
