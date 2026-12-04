import { html, fixture, expect } from '@open-wc/testing';
import sinon from 'sinon';
import { Router } from '@vaadin/router';
import '../src/SuccessAndError/Success.js';
import '../src/SuccessAndError/Error.js';

describe('Success screen', () => {
  let element;

  beforeEach(async () => {
    element = await fixture(html`<loan-success></loan-success>`);
  });

  afterEach(() => {
    sinon.restore();
  });

  it('should render the success component', () => {
    expect(element).to.exist;
    expect(element.shadowRoot).to.exist;
  });

  it('should render the success heading', () => {
    const heading = element.shadowRoot.querySelector('h2');
    expect(heading).to.exist;
    expect(heading.textContent).to.include('!!!');
  });

  it('should render the success description', () => {
    expect(element.shadowRoot.querySelector('p')).to.exist;
  });

  it('should render the Home button', () => {
    expect(element.shadowRoot.querySelector('.home-btn')).to.exist;
  });

  it('should navigate to home when Home button is clicked', () => {
    const routerStub = sinon.stub(Router, 'go');
    element.shadowRoot.querySelector('.home-btn').click();
    expect(routerStub.calledOnce).to.equal(true);
    expect(routerStub.calledWith('/')).to.equal(true);
  });

  it('should call Router.go when _toHome is invoked', () => {
    const routerStub = sinon.stub(Router, 'go');
    element._toHome();
    expect(routerStub.calledOnce).to.equal(true);
    expect(routerStub.calledWith('/')).to.equal(true);
  });
});

describe('error screen', () => {
  let element;

  beforeEach(async () => {
    element = await fixture(html`<loan-error></loan-error>`);
  });

  afterEach(() => {
    sinon.restore();
  });

  it('should render the error component', () => {
    expect(element).to.exist;
  });

  it('should render the error heading', () => {
    expect(element.shadowRoot.querySelector('h2')).to.exist;
  });

  it('should render the error description', () => {
    expect(element.shadowRoot.querySelector('p')).to.exist;
  });

  it('should render the Home button', () => {
    expect(element.shadowRoot.querySelector('.home-btn')).to.exist;
  });

  it('should navigate to the home page when Home is clicked', () => {
    const routerStub = sinon.stub(Router, 'go');
    element.shadowRoot.querySelector('.home-btn').click();
    expect(routerStub.calledOnce).to.equal(true);
    expect(routerStub.calledWith('/')).to.equal(true);
  });

  it('should navigate to home when _toHome is called', () => {
    const routerStub = sinon.stub(Router, 'go');
    element._toHome();
    expect(routerStub.calledOnce).to.equal(true);
    expect(routerStub.calledWith('/')).to.equal(true);
  });
});
