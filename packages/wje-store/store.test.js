import { expect } from '@open-wc/testing';
import sinon from 'sinon';
import { defaultStoreActions, store } from './store.js';

let testId = 0;

function stateName(name) {
    testId += 1;
    return `store-test-${name}-${testId}`;
}

describe('Store object reducer', () => {
    afterEach(() => {
        sinon.restore();
    });

    it('ignores LOAD actions for different state entries', () => {
        const objectState = stateName('object');
        const arrayState = stateName('array');

        store.define(objectState, {});
        store.define(arrayState, []);

        const errorStub = sinon.stub(console, 'error');

        store.dispatch(defaultStoreActions.loadAction(arrayState)([]));

        expect(errorStub.calledWithMatch('Nemôžete použiť akciu LOAD na objekt')).to.equal(false);
    });

    it('reports LOAD actions for object state entries', () => {
        const objectState = stateName('object');

        store.define(objectState, {});

        const errorStub = sinon.stub(console, 'error');

        store.dispatch(defaultStoreActions.loadAction(objectState)({}));

        expect(errorStub.calledWithMatch('Nemôžete použiť akciu LOAD na objekt')).to.equal(true);
    });
});
