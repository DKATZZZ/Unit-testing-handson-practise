import { html, fixture, expect } from '@open-wc/testing';
import '../locale/inline-data.js';
import '../loan-application.js';

describe('LoanApplication', () => {
  let element;

  beforeEach(async () => {
    element = await fixture(html`<loan-application></loan-application>`);
  });

  it('initializes default title and counter properties', () => {
    expect(element.title).to.equal('Hey there');
    expect(element.counter).to.equal(5);
  });

  it('renders the dash-board child component inside shadowRoot', () => {
    const dashboard = element.shadowRoot.querySelector('dash-board');
    expect(dashboard).to.exist;
  });

  it('increments the counter property when __increment is called', () => {
    element.__increment();
    expect(element.counter).to.equal(6);
  })
});
