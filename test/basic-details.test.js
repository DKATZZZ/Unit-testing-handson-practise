import { html, fixture, expect } from '@open-wc/testing';
import { stub, useFakeTimers, restore } from 'sinon';
import '../src/LoanBasicDetails/BasicDetails.js';
import { Router } from '@vaadin/router';

describe('Basic details', () => {
  let element;

  beforeEach( async ()=>{
    stub(window.localStorage, 'getItem').withArgs('type').returns('personal loan');
    stub(window.localStorage, 'setItem');
    stub(Router, 'go');

    element = await fixture(html`<basic-details></basic-details>`);
  });

  afterEach( ()=>{
    restore();
  });

  it('initializes default properties and reads type from local storage', ()=>{
    expect(element.amount).to.equal(10000);
    expect(element.range).to.equal(2);
    expect(element.emiCalc).to.equal(0);
    expect(element.type).to.equal('personal loan');
    expect(window.localStorage.getItem.calledOnceWith('type')).to.be.true;
  });

  it('renders from fields and navigation buttons', ()=>{
    const typeInput = element.shadowRoot.querySelector('.type');
    const amountInput = element.shadowRoot.querySelector('.amount');
    const periodInput = element.shadowRoot.querySelector('.period');
    const prevBtn = element.shadowRoot.querySelector('.btn-previous');
    const nextBtn = element.shadowRoot.querySelector('.btn-next');

    expect(typeInput).to.exist;
    expect(typeInput.value).to.equal('personal loan');
    expect(amountInput).to.exist;
    expect(periodInput).to.exist;
    expect(prevBtn).to.exist;
    expect(nextBtn).to.exist;
  });

  it('converts entered amount to words on keyup',()=>{
    const wordDiv = element.shadowRoot.querySelector('#word');
    const amountInput = element.shadowRoot.querySelector('.amount');
    amountInput.value = '15,0000';
    amountInput.dispatchEvent(new KeyboardEvent('keyup'));

    expect(wordDiv.innerHTML).to.not.equal('');
  });

  it('navigates to dashboard when previous button is clicked', ()=>{
    const prevBtn = element.shadowRoot.querySelector('.btn-previous');
    prevBtn.click();

    expect(Router.go.calledOnceWith('/')).to.be.true;
  });

  it('add and remove e-handle class when amount is below 10000',()=>{
    const clock=useFakeTimers();
    const fetchStub=stub(window,'fetch');

    const amountInput=element.shadowRoot.querySelector('.amount');
    amountInput.value='5000';

    element._captureDetails();

    expect(amountInput.classList.contains('e-handle')).to.be.true;
    expect(fetchStub.called).to.be.false;

    clock.tick(2000);
    expect(amountInput.classList.contains('e-handle')).to.be.false;
    clock.restore();
  });

  it('posts loan details, stores EMI response in localStorage, and redirects to/emidetails', async()=>{
    const mockResponseData={ emi:4500, totalInterest: 800};

    const fetchStub =stub(window,'fetch').resolves({
      json: stub().resolves(mockResponseData),
    });

    const typeInput=element.shadowRoot.querySelector('.type');
    const amountInput= element.shadowRoot.querySelector('.amount');
    const periodInput= element.shadowRoot.querySelector('.period');

    typeInput.value='Home Loan';
    amountInput.value='50000';
    periodInput.value='5';

    element._captureDetails();

    expect(fetchStub.calledOnce).to.be.true;
    const [url,options] = fetchStub.firstCall.args;
    expect(url).to.equal('https://loanfeapi.herokuapp.com/calculate-emi');
    expect(options.method).to.equal('POST');
    expect(options.headers).to.deep.equal({'Content-Type': 'application/json'});
    expect(JSON.parse(options.body)).to.deep.equal({
      name: 'Home Loan',
      amount: '50000',
      period: '5',
    });

    await new Promise((resolve) => setTimeout(resolve,0));

    expect(element.emiCalc).to.deep.equal(mockResponseData);
    expect(
      window.localStorage.setItem.calledOnceWith('emi', JSON.stringify(mockResponseData))
    ).to.be.true;
    expect(Router.go.calledOnceWith('/emidetails')).to.be.true;
  });
});