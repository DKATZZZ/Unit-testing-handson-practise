import { html, fixture, expect } from '@open-wc/testing';
import { localize } from '@lion/localize';
import '../locale/inline-data.js';
import '../src/header/Header.js';

describe('Loan Header', () => {
  let element;
  beforeEach(async () => {
    localize.locale = 'en-GB';
    element = await fixture(html`<loan-header></loan-header>`);
    await new Promise((resolve) => setTimeout(resolve, 0));
    await element.updateComplete;
  });

  it('renders heading and language buttons with default active state', () => {
    const heading = element.shadowRoot.querySelector('header p');
    const buttons = element.shadowRoot.querySelectorAll('button');
    const enBtn = buttons[0];
    const nlBtn = buttons[1];

    expect(heading).to.exist;
    expect(enBtn).to.exist;
    expect(nlBtn).to.exist;

    expect(enBtn.classList.contains('bg-btn-color')).to.be.true;
    expect(enBtn.classList.contains('btn-cursor')).to.be.false;
    expect(nlBtn.classList.contains('bg-btn-color')).to.be.false;
    expect(nlBtn.classList.contains('btn-cursor')).to.be.true;
  });

  it('switches locale to nl-NL and updates button classes when NL button is clicked', () => {
    const [enBtn, nlBtn] = element.shadowRoot.querySelectorAll('button');

    nlBtn.click();

    expect(localize.locale).to.equal('nl-NL');
    expect(nlBtn.classList.contains('bg-btn-color')).to.be.true;
    expect(nlBtn.classList.contains('btn-cursor')).to.be.false;
    expect(enBtn.classList.contains('bg-btn-color')).to.be.false;
    expect(enBtn.classList.contains('btn-cursor')).to.be.true;
  });

  it('switches locale back to en-GB when EN button is clicked after switching to NL', () => {
    const [enBtn, nlBtn] = element.shadowRoot.querySelectorAll('button');

    nlBtn.click();
    enBtn.click();

    expect(localize.locale).to.equal('en-GB');
    expect(enBtn.classList.contains('bg-btn-color')).to.be.true;
    expect(enBtn.classList.contains('btn-cursor')).to.be.false;
    expect(nlBtn.classList.contains('bg-btn-color')).to.be.false;
    expect(nlBtn.classList.contains('btn-cursor')).to.be.true;
  });

  it('does nothing if an already active button is clicked', () => {
    const [enBtn] = element.shadowRoot.querySelectorAll('button');

    enBtn.click();

    expect(localize.locale).to.equal('en-GB');
    expect(enBtn.classList.contains('bg-btn-color')).to.be.true;
  });

});