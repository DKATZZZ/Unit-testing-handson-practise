import { html, fixture, expect } from '@open-wc/testing';
import { stub, restore, useFakeTimers } from 'sinon';
import '../src/Customer/Customer-details.js';
import { Router } from '@vaadin/router';

describe('customer details', () => {
  let element;
  beforeEach(async () => {
    stub(Router, 'go');
    element = await fixture(html`<customer-details></customer-details>`);
  });

  afterEach(() => {
    restore();
  });

  it('renders all customer form fields and navigation buttons', () => {
    const form = element.shadowRoot.querySelector('lion-form');
    const firstName = element.shadowRoot.getElementById('first_name');
    const lastName = element.shadowRoot.getElementById('last_name');
    const dob = element.shadowRoot.getElementById('dateof_birth');
    const email = element.shadowRoot.getElementById('email');
    const mobile = element.shadowRoot.getElementById('mobile_number');
    const salary = element.shadowRoot.getElementById('monthly_salary');
    const emis = element.shadowRoot.getElementById('EMIs_amount');
    const terms = element.shadowRoot.getElementById('terms');
    const backBtn = element.shadowRoot.querySelector('.backbg-btn-color');
    const nextBtn = element.shadowRoot.getElementById('nextbtn');

    expect(form).to.exist;
    expect(firstName).to.exist;
    expect(lastName).to.exist;
    expect(dob).to.exist;
    expect(email).to.exist;
    expect(mobile).to.exist;
    expect(salary).to.exist;
    expect(emis).to.exist;
    expect(terms).to.exist;
    expect(backBtn).to.exist;
    expect(nextBtn).to.exist;
  });

  it('navigates to /emidetails when back button is clicked', () => {
    const backBtn = element.shadowRoot.querySelector('.backbg-btn-color');
    backBtn.click();
    expect(Router.go.calledOnceWith('/emidetails')).to.be.true;
  });

  it('adds and removes error-handle class when invalid from is submitted', async () => {
    const clock = useFakeTimers();
    const fetchStub = stub(window, 'fetch');
    const lionForm = element.shadowRoot.querySelector('lion-form');
    const firstName = element.shadowRoot.getElementById('first_name');

    lionForm.submit();
    await element.updateComplete;

    expect(firstName.classList.contains('error-handle')).to.be.true;
    expect(fetchStub.called).to.be.false;

    clock.tick(2000);
    expect(firstName.classList.contains('error-handle')).to.be.false;

    clock.restore();
  });

  it('submits valid form data and redirects to /success when response state is 200', async () => {
    const fetchStub = stub(window, 'fetch').resolves({ status: 200 });
    const lionForm = element.shadowRoot.querySelector('lion-form');

    element.shadowRoot.getElementById('first_name').modelValue = 'John';
    element.shadowRoot.getElementById('last_name').modelValue = 'Doe';
    element.shadowRoot.getElementById('email').modelValue = 'john@example.com';
    element.shadowRoot.getElementById('mobile_number').modelValue = '9876543210';
    element.shadowRoot.getElementById('monthly_salary').modelValue = 50000;
    element.shadowRoot.getElementById('EMIs_amount').modelValue = 5000;
    element.shadowRoot.querySelector('lion-checkbox').checked = true;
    await element.updateComplete;

    lionForm.submit();
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetchStub.calledOnce).to.be.true;
    const [url, options] = fetchStub.firstCall.args;
    expect(url).to.equal('https://loanfeapi.herokuapp.com/submit-form');
    expect(options.method).to.equal('POST');
    expect(Router.go.calledOnceWith('/success')).to.be.true;
  });
});
