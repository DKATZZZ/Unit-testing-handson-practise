import { html, fixture, expect } from '@open-wc/testing';
import sinon from 'sinon';
import { Router } from '@vaadin/router';
import '../src/LoanBasicDetails/BasicDetails.js';
import { inWords } from '../src/utils/numToWord.js';

describe('Basic details', () => {
  let element;

  beforeEach(async () => {
    localStorage.setItem('type', 'Home Loan');
    localStorage.removeItem('emi');
    element = await fixture(html`<basic-details></basic-details>`);
  });

  afterEach(() => {
    localStorage.clear();
    sinon.restore();
  });

  it('should render the component', () => {
    expect(element).to.exist;
  });

  it('should initialize the default component values', () => {
    expect(element.amount).to.equal(10000);
    expect(element.range).to.equal(2);
    expect(element.emiCalc).to.equal(0);
  });

  it('should update the type value from localStorage', () => {
    expect(element.type).to.equal('Home Loan');
  });

  it('should handle a missing loan type in localStorage', async () => {
    localStorage.removeItem('type');
    element = await fixture(html`<basic-details></basic-details>`);
    expect(element.type).to.equal(null);
  });

  it('should render all required form fields', () => {
    const typeInput = element.shadowRoot.querySelector('.type');
    const amountInput = element.shadowRoot.querySelector('.amount');
    const periodInput = element.shadowRoot.querySelector('.period');

    expect(typeInput).to.exist;
    expect(amountInput).to.exist;
    expect(periodInput).to.exist;
  });

  it('should render the loan details heading', () => {
    const heading = element.shadowRoot.querySelector('h2');
    expect(heading).to.exist;
  });

  it('should convert the entered amount into words', () => {
    const amountInput = element.shadowRoot.querySelector('.amount');
    amountInput.value = '10000';
    element._numToWord();
    const wordElement = element.shadowRoot.querySelector('#word');
    expect(wordElement.textContent).to.equal(inWords(10000));
  });

  it('should reject an amount below 10000', () => {
    const amountInput = element.shadowRoot.querySelector('.amount');
    amountInput.value = '5000';
    element._captureDetails();
    expect(amountInput.classList.contains('e-handle')).to.equal(true);
  });

  it('should call the EMI API when valid details are entered', async () => {

    const amountInput = element.shadowRoot.querySelector('.amount');
    amountInput.value = '500000';
    const mockResponse = {
      emi: 10000
    };
    const fetchStub = sinon.stub(globalThis, 'fetch');
    fetchStub.resolves({
      json: sinon.stub().resolves(mockResponse)
    });
    const routerStub = sinon.stub(Router, 'go');
    await element._captureDetails();
    expect(fetchStub.calledOnce).to.equal(true);
    expect(fetchStub.firstCall.args[1].method).to.equal('POST');
    const requestBody = JSON.parse(fetchStub.firstCall.args[1].body);
    expect(requestBody.amount).to.equal('500000');
    expect(routerStub.calledWith('/emidetails')).to.equal(true);
  });

  it('should store the EMI response in localStorage', async () => {
    element.shadowRoot.querySelector('.amount').value = '500000';
    const mockResponse = { emi: 10000 };
    sinon.stub(globalThis, 'fetch').resolves({
      json: sinon.stub().resolves(mockResponse),
    });
    sinon.stub(Router, 'go');
    await element._captureDetails();
    const storedEMI = JSON.parse(localStorage.getItem('emi'));
    expect(storedEMI).to.deep.equal(mockResponse);
  });

  it('should navigate to the dashboard when previous is clicked', () => {
    const routerStub = sinon.stub(Router, 'go');
    element._toDashboard();
    expect(routerStub.calledOnce).to.equal(true);
    expect(routerStub.calledWith('/')).to.equal(true);
  });

  it('should not navigate when the amount is invalid', () => {
    const routerStub = sinon.stub(Router, 'go');
    element.shadowRoot.querySelector('.amount').value = '5000';
    element._captureDetails();
    expect(routerStub.called).to.equal(false);
  });


  it('should remove the error class after 2 seconds', async () => {
    const clock = sinon.useFakeTimers();
    const amountInput = element.shadowRoot.querySelector('.amount');
    amountInput.value = '5000';
    element._captureDetails();
    expect(amountInput.classList.contains('e-handle')).to.equal(true);
    await clock.tickAsync(2000);
    expect(amountInput.classList.contains('e-handle')).to.equal(false);
  });



});
