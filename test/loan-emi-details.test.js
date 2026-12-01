import { html, fixture, expect } from '@open-wc/testing';
import sinon from 'sinon';
import { Router } from '@vaadin/router';
import '../src/LoanEMIDetails/LoanEMIDetails.js';

describe('Loan EMI details', () => {
  let element;
  let mockEMIData;

  beforeEach(async () => {
    mockEMIData = {
      interestRate: 8.5,
      monthlyEMI: 12500,
      principal: 500000,
      interest: 100000,
      totalAmount: 600000,
    };

    localStorage.setItem('emi', JSON.stringify(mockEMIData));

    element = await fixture(html`<loanemi-details></loanemi-details>`);

    await element.updateComplete;
  });

  afterEach(() => {
    sinon.restore();
    localStorage.clear();
  });

  it('should render the Loan EMI details component', () => {
    expect(element).to.exist;
    expect(element.shadowRoot).to.exist;
  });

  it('should initialize EMI data', () => {
    expect(element._data).to.deep.equal(mockEMIData);
  });

  it('should retrieve EMI data from localStorage', () => {
    const storedData = JSON.parse(localStorage.getItem('emi'));
    expect(element._data).to.deep.equal(storedData);
  });

  it('should display EMI Details heading', () => {
    const heading = element.shadowRoot.querySelector('h2');
    expect(heading).to.exist;
    expect(heading.textContent.trim()).to.equal('EMI Details');
  });

  it('should render the EMI details container', () => {
    const emiDetails = element.shadowRoot.querySelector('.emi-details');
    expect(emiDetails).to.exist;
  });

  it('should display the interest rate', () => {
    const spans = element.shadowRoot.querySelectorAll('.emi-details span');
    expect(spans[0].textContent.trim()).to.equal('8.5 %');
  });

  it('should display the monthly EMI', () => {
    const spans = element.shadowRoot.querySelectorAll('.emi-details span');
    expect(spans[1].textContent.trim()).to.equal('12500');
  });

  it('should display the principal amount', () => {
    const spans = element.shadowRoot.querySelectorAll('.emi-details span');
    expect(spans[2].textContent.trim()).to.equal('500000');
  });

  it('should display the interest amount', () => {
    const spans = element.shadowRoot.querySelectorAll('.emi-details span');
    expect(spans[3].textContent.trim()).to.equal('100000');
  });

  it('should display the total amount', () => {
    const spans = element.shadowRoot.querySelectorAll('.emi-details span');
    expect(spans[4].textContent.trim()).to.equal('600000');
  });

  it('should render the Cancel button', () => {
    const cancelButton = element.shadowRoot.querySelector('.cancel-btn');
    expect(cancelButton).to.exist;
  });

  it('should render the Continue button', () => {
    const continueButton = element.shadowRoot.querySelector('.continue-btn');
    expect(continueButton).to.exist;
  });

  it('should navigate to Basic Details when Cancel is clicked', () => {
    const routerStub = sinon.stub(Router, 'go');
    element._toBasicDetails();
    expect(routerStub.calledOnce).to.equal(true);
    expect(routerStub.calledWith('/details')).to.equal(true);
  });

  it('should navigate to Customer Details when Continue is clicked', () => {
    const routerStub = sinon.stub(Router, 'go');
    element._toCustomer();
    expect(routerStub.calledOnce).to.equal(true);
    expect(routerStub.calledWith('/customer')).to.equal(true);
  });

  it('should call Basic Details navigation when Cancel button is clicked', () => {
    const routerStub = sinon.stub(Router, 'go');
    const cancelButton = element.shadowRoot.querySelector('.cancel-btn');
    cancelButton.click();
    expect(routerStub.calledOnce).to.equal(true);
    expect(routerStub.calledWith('/details')).to.equal(true);
  });
});
