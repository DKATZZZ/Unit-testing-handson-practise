import { html, fixture, expect } from '@open-wc/testing';
import { stub, restore } from 'sinon';
import { Router } from '@vaadin/router';
import { localize } from '@lion/localize';
import '../locale/inline-data.js';
import '../src/SuccessAndError/Success.js';
import '../src/SuccessAndError/Error.js';

describe('Success screen', () => {
  let element;

  beforeEach(async () => {
    localize.locale = 'en-GB';
    stub(Router, 'go');
    element = await fixture(html`<loan-success></loan-success>`);
    await new Promise((resolve) => setTimeout(resolve, 0));
    await element.updateComplete;
  });

  afterEach(() => {
    restore();
  });

  it('renders success heading, description, and home button', () => {
    const heading = element.shadowRoot.querySelector('h2');
    const description = element.shadowRoot.querySelector('p');
    const homeBtn = element.shadowRoot.querySelector('.home-btn');

    expect(heading).to.exist;
    expect(heading.textContent.trim()).to.include('!!!');
    expect(description).to.exist;
    expect(homeBtn).to.exist;
  });

  it('navigates to home (/) when home button is clicked', () => {
    const homeBtn = element.shadowRoot.querySelector('.home-btn');
    homeBtn.click();

    expect(Router.go.calledOnceWith('/')).to.be.true;
  });
});

describe('error screen', () => {
  let element;

  beforeEach(async () => {
    localize.locale = 'en-GB';
    stub(Router, 'go');
    element = await fixture(html`<loan-error></loan-error>`);
    await new Promise((resolve) => setTimeout(resolve, 0));
    await element.updateComplete;
  });

  afterEach(() => {
    restore();
  });

  it('renders error heading, description, and home button', () => {
    const heading = element.shadowRoot.querySelector('h2');
    const description = element.shadowRoot.querySelector('p');
    const homeBtn = element.shadowRoot.querySelector('.home-btn');

    expect(heading).to.exist;
    expect(heading.textContent.trim()).to.include('Oops');
    expect(description).to.exist;
    expect(homeBtn).to.exist;
  });

  it('navigates to home (/) when home button is clicked', () => {
    const homeBtn = element.shadowRoot.querySelector('.home-btn');
    homeBtn.click();

    expect(Router.go.calledOnceWith('/')).to.be.true;
  });
});