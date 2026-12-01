
import { html, fixture, expect } from '@open-wc/testing';
import sinon from 'sinon';
import { localize } from '@lion/localize';

import '../src/header/Header.js';

describe('loan-header', () => {
  let element;
  let originalLocale;

  beforeEach(async () => {
    originalLocale = localize.locale;
    localize.locale = 'en-GB';

    element = await fixture(
      html`<loan-header></loan-header>`
    );

    await element.updateComplete;
  });

  afterEach(() => {
    sinon.restore();
    localize.locale = originalLocale;
  });

  it('should render the header component', () => {
    expect(element).to.exist;
    expect(element.shadowRoot).to.exist;
  });

  it('should render the header heading', () => {
    const heading = element.shadowRoot.querySelector('header p');
    expect(heading).to.exist;
  });

  it('should render the English button', () => {
    const englishButton = element.shadowRoot.querySelector('#en-GB');
    expect(englishButton).to.exist;
    expect(englishButton.textContent.trim()).to.equal('EN');
  });

  it('should render the Dutch button', () => {
    const dutchButton = element.shadowRoot.querySelector('#nl-NL');
    expect(dutchButton).to.exist;
    expect(dutchButton.textContent.trim()).to.equal('NL');
  });

  it('should select English by default', () => {
    const englishButton = element.shadowRoot.querySelector('#en-GB');
    expect(englishButton.classList.contains('bg-btn-color')).to.equal(true);
    expect(englishButton.classList.contains('btn-cursor')).to.equal(false);
  });

  it('should not select Dutch by default', () => {
    const dutchButton = element.shadowRoot.querySelector('#nl-NL');
    expect(dutchButton.classList.contains('btn-cursor')).to.equal(true);
    expect(dutchButton.classList.contains('bg-btn-color')).to.equal(false);
  });

  it('should call localeChanged when English button is clicked', () => {
    const localeChangedSpy = sinon.spy(element, 'localeChanged');
    const englishButton = element.shadowRoot.querySelector('#en-GB');
    englishButton.click();
    expect(localeChangedSpy.calledOnce).to.equal(true);
    expect(englishButton.id).to.equal('en-GB');
  });

  it('should call localeChanged when Dutch button is clicked', () => {
    const localeChangedSpy = sinon.spy(element, 'localeChanged');
    const dutchButton = element.shadowRoot.querySelector('#nl-NL');
    dutchButton.click();
    expect(localeChangedSpy.calledOnce).to.equal(true);
    expect(dutchButton.id).to.equal('nl-NL');
  });

  it('should change locale to Dutch when Dutch button is clicked', () => {
    const dutchButton = element.shadowRoot.querySelector('#nl-NL');
    dutchButton.click();
    expect(localize.locale).to.equal('nl-NL');
  });

  it('should change locale back to English', () => {
    const dutchButton = element.shadowRoot.querySelector('#nl-NL');
    const englishButton = element.shadowRoot.querySelector('#en-GB');
    dutchButton.click();
    englishButton.click();
    expect(localize.locale).to.equal('en-GB');
  });

  it('should update button classes when Dutch is selected', () => {
    const dutchButton = element.shadowRoot.querySelector('#nl-NL');
    const englishButton = element.shadowRoot.querySelector('#en-GB');
    dutchButton.click();
    expect(dutchButton.classList.contains('bg-btn-color')).to.equal(true);
    expect(dutchButton.classList.contains('btn-cursor')).to.equal(false);
    expect(englishButton.classList.contains('bg-btn-color')).to.equal(false);
    expect(englishButton.classList.contains('btn-cursor')).to.equal(true);
  });

  it('should update button classes when English is selected', () => {
    const dutchButton = element.shadowRoot.querySelector('#nl-NL');
    const englishButton = element.shadowRoot.querySelector('#en-GB');
    dutchButton.click();
    englishButton.click();
    expect(englishButton.classList.contains('bg-btn-color')).to.equal(true);
    expect(englishButton.classList.contains('btn-cursor')).to.equal(false);
    expect(dutchButton.classList.contains('bg-btn-color')).to.equal(false);
    expect(dutchButton.classList.contains('btn-cursor')).to.equal(true);
  });

  it('should not change locale when English is already selected', () => {
    const englishButton = element.shadowRoot.querySelector('#en-GB');
    englishButton.click();
    expect(localize.locale).to.equal('en-GB');
  });

  it('should not change locale when Dutch is already selected', () => {
    const dutchButton = element.shadowRoot.querySelector('#nl-NL');
    dutchButton.click();
    expect(localize.locale).to.equal('nl-NL');
  });

  it('should not change locale for an invalid locale ID', () => {
    const localeChangedSpy = sinon.spy(element, 'localeChanged');

    element.localeChanged({
      target: { id: 'invalid-locale' }
    });

    expect(localeChangedSpy.calledOnce).to.equal(true);
    expect(localize.locale).to.equal('en-GB');
  });

  it('should preserve button classes for an invalid locale ID', () => {
    const englishButton = element.shadowRoot.querySelector('#en-GB');
    const dutchButton = element.shadowRoot.querySelector('#nl-NL');

    element.localeChanged({
      target: { id: 'invalid-locale' }
    });
    expect(englishButton.classList.contains('bg-btn-color')).to.equal(true);
    expect(dutchButton.classList.contains('btn-cursor')).to.equal(true);
  });
});
