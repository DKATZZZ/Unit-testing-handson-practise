import { html, fixture, expect } from '@open-wc/testing';
import sinon from 'sinon';
import { Router } from '@vaadin/router';
import '../src/Customer/Customer-details.js';

describe('Customer Details', () => {
  let element;

  beforeEach(async () => {
    element = await fixture(html`<customer-details></customer-details>`);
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
    expect(element.shadowRoot.querySelector('h2')).to.exist;
  });

  it('should render the lion-form component', () => {
    expect(element.shadowRoot.querySelector('lion-form')).to.exist;
  });

  it('should render first name input', () => {
    expect(element.shadowRoot.querySelector('#first_name')).to.exist;
  });

  it('should render last name input', () => {
    expect(element.shadowRoot.querySelector('#last_name')).to.exist;
  });

  it('should render date of birth input', () => {
    expect(element.shadowRoot.querySelector('#dateof_birth')).to.exist;
  });

  it('should render email input', () => {
    expect(element.shadowRoot.querySelector('#email')).to.exist;
  });

  it('should render mobile number input', () => {
    expect(element.shadowRoot.querySelector('#mobile_number')).to.exist;
  });

  it('should render monthly salary input', () => {
    expect(element.shadowRoot.querySelector('#monthly_salary')).to.exist;
  });

  it('should render previous EMI input', () => {
    expect(element.shadowRoot.querySelector('#EMIs_amount')).to.exist;
  });

  it('should render terms checkbox group', () => {
    expect(element.shadowRoot.querySelector('lion-checkbox-group')).to.exist;
  });

  it('should render Previous and Next buttons', () => {
    expect(element.shadowRoot.querySelectorAll('lion-button').length).to.equal(
      2
    );
  });

  it('should navigate to EMI details when Previous is clicked', () => {
    const routerStub = sinon.stub(Router, 'go');
    element._toEmidetails();
    expect(routerStub.calledOnce).to.equal(true);
    expect(routerStub.calledWith('/emidetails')).to.equal(true);
  });

  it('should prevent default browser form submission', () => {
    const form = element.shadowRoot.querySelector('form');
    const event = new Event('submit', { bubbles: true, cancelable: true });
    form.dispatchEvent(event);
    expect(event.defaultPrevented).to.equal(true);
  });
});
