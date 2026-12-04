import { html, fixture, expect } from '@open-wc/testing';
import sinon from 'sinon';
import '../loan-application.js';

describe('LoanApplication', () => {
  let element;

  beforeEach(async () => {
    element = await fixture(html`<loan-application></loan-application>`);
    await element.updateComplete;
  });

  afterEach(() => {
    sinon.restore();
  });

  it('should render the LoanApplication component', () => {
    expect(element).to.exist;
    expect(element.shadowRoot).to.exist;
  });

  it('should initialize the default title', () => {
    expect(element.title).to.equal('Hey there');
  });

  it('should initialize the counter with 5', () => {
    expect(element.counter).to.equal(5);
  });

  it('should increment the counter multiple times', () => {
    element.__increment();
    element.__increment();
    element.__increment();
    expect(element.counter).to.equal(8);
  });

  it('should render the dashboard', () => {
    expect(element.shadowRoot.querySelector('dash-board')).to.exist;
  });
});
