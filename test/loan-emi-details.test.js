import { html, fixture, expect } from '@open-wc/testing';
import { stub, restore } from 'sinon';
import { Router } from '@vaadin/router';
import '../src/LoanEMIDetails/LoanEMIDetails.js';

describe('Loan EMI details', () => {
  // Write test cases inside this block
  let element;
  const mockEmiData = {
    interestRate: 10,
    monthlyEMI: 500,
    principal: 10000,
    interest: 2000,
    totalAmount: 12000,
  };

  beforeEach(async () => {
    stub(window.localStorage, 'getItem').withArgs('emi').returns(JSON.stringify(mockEmiData));
    stub(Router, 'go');

    element = await fixture(html`<loanemi-details></loanemi-details>`);
  });

  afterEach(() => {
    restore();
  });

  it('reads EMI details from localStorage and renders all values', () => {
    expect(window.localStorage.getItem.calledOnceWith('emi')).to.be.true;
    expect(element._data).to.deep.equal(mockEmiData);

    const spans = element.shadowRoot.querySelectorAll('.emi-details span');
    expect(spans.length).to.equal(5);
    expect(spans[0].textContent.trim()).to.equal('10 %');
    expect(spans[1].textContent.trim()).to.equal('500');
    expect(spans[2].textContent.trim()).to.equal('10000');
    expect(spans[3].textContent.trim()).to.equal('2000');
    expect(spans[4].textContent.trim()).to.equal('12000');
  });

  it('navigates to /details when cancel button is clicked', () => {
    const cancelBtn = element.shadowRoot.querySelector('.cancel-btn');
    cancelBtn.click();
    expect(Router.go.calledOnceWith('/details'));
  })

  it('navigates to /customer when continue button is clicked', () => {
    const continueBtn = element.shadowRoot.querySelector('.continue-btn');
    continueBtn.click();
    expect(Router.go.calledOnceWith('/customer'));
  })
});