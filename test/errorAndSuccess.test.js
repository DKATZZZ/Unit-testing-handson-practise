import { html, fixture, expect } from '@open-wc/testing';
import sinon from 'sinon';
import { Router } from '@vaadin/router';
import '../src/SuccessAndError/Success.js';
import '../src/SuccessAndError/Error.js';

describe('Success screen ', () => {
  let element;

  beforeEach(async () => {
    element = await fixture(
      html`<loan-success></loan-success>`
    );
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
    const description = element.shadowRoot.querySelector('p');

    expect(description).to.exist;
  });

  it('should render the Home button', () => {
    const homeButton = element.shadowRoot.querySelector('.home-btn');
    expect(homeButton).to.exist;
  });

  it('should navigate to home when Home button is clicked', () => {
    const routerStub = sinon.stub(Router, 'go');
    const homeButton = element.shadowRoot.querySelector('.home-btn');

    homeButton.click();
    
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

  afterEach(() => {
    sinon.restore();
  });

  beforeEach(async () => {
    element = await fixture(html`<loan-error></loan-error>`);
  });

  it('should render the error component', () => {
    expect(element).to.exist;
  });

  it('should render the error heading', () => {
    const heading = element.shadowRoot.querySelector('h2');
    expect(heading).to.exist;
  });

  it('should render the error description', () => {
    const paragraph = element.shadowRoot.querySelector('p');
    expect(paragraph).to.exist;
  });

  it('should render the Home button', () => {
    const homeButton = element.shadowRoot.querySelector('.home-btn');
    expect(homeButton).to.exist;
  });

  it('should navigate to the home page when Home is clicked', () => {
    const routerStub = sinon.stub(Router, 'go');

    const homeButton = element.shadowRoot.querySelector('.home-btn');
    homeButton.click();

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
