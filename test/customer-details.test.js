
import { html, fixture, expect } from '@open-wc/testing';
import sinon from 'sinon';
import { Router } from '@vaadin/router';

import '../src/Customer/Customer-details.js';

describe('Customer Details', () => {
  let element;

  beforeEach(async () => {
    element = await fixture(
      html`<customer-details></customer-details>`
    );
  });

  afterEach(() => {
    sinon.restore();
  });

  it('should create the component', () => {
    expect(element).to.exist;
  });

  it('should be a LitElement component', () => {
    expect(element.updateComplete).to.exist;
  });

  it('should render the customer details heading', () => {
    const heading = element.shadowRoot.querySelector('h2');
    expect(heading).to.exist;
  });

  it('should render the lion-form component', () => {
    const form = element.shadowRoot.querySelector('lion-form');
    expect(form).to.exist;
  });

  it('should render first name input', () => {
    const input = element.shadowRoot.querySelector(
      '#first_name'
    );
    expect(input).to.exist;
  });

  it('should render last name input', () => {
    const input = element.shadowRoot.querySelector(
      '#last_name'
    );
    expect(input).to.exist;
  });

  it('should render date of birth input', () => {
    const input = element.shadowRoot.querySelector(
      '#dateof_birth'
    );
    expect(input).to.exist;
  });

  it('should render email input', () => {
    const input = element.shadowRoot.querySelector('#email');
    expect(input).to.exist;
  });

  it('should render mobile number input', () => {
    const input = element.shadowRoot.querySelector(
      '#mobile_number'
    );
    expect(input).to.exist;
  });

  it('should render monthly salary input', () => {
    const input = element.shadowRoot.querySelector(
      '#monthly_salary'
    );
    expect(input).to.exist;
  });

  it('should render previous EMI input', () => {
    const input = element.shadowRoot.querySelector(
      '#EMIs_amount'
    );
    expect(input).to.exist;
  });

  it('should render terms checkbox group', () => {
    const checkbox = element.shadowRoot.querySelector(
      'lion-checkbox-group'
    );
    expect(checkbox).to.exist;
  });

  it('should render Previous button', () => {
    const buttons = element.shadowRoot.querySelectorAll(
      'lion-button'
    );
    expect(buttons.length).to.equal(2);
  });

  it('should prevent default browser form submission', () => {
    const form = element.shadowRoot.querySelector('form');

    const event = new Event('submit', {
      bubbles: true,
      cancelable: true,
    });

    form.dispatchEvent(event);

    expect(event.defaultPrevented).to.equal(true);
  });
});
