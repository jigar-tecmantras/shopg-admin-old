import React from 'react';
import {render} from '@testing-library/react';
import App from './App';

import {BrowserRouter} from 'react-router-dom';
import {Provider} from 'react-redux';
import {store} from 'store';

jest.mock('react-apexcharts', () => ({
  __esModule: true,
  default: jest.fn(),
}));

jest.mock('react-datepicker', () => ({
  __esModule: true,
  default: jest.fn(props => (
    <input data-testid="mocked-datepicker" {...props} />
  )),
}));

describe('YourComponent', () => {
  test('renders without Crashing', () => {
    render(
      <BrowserRouter>
        <Provider store={store}>
          <App />
        </Provider>
      </BrowserRouter>,
    );
  });
});
