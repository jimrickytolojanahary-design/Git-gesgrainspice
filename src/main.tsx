import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {
  renderCategoryPieChart,
  type CategoryPieOptions,
  type CategorySlice,
} from './charts/categoryPieChart.ts';
import {
  renderMarginLineChart,
  type MarginLineOptions,
  type MarginSeries,
} from './charts/marginLineChart.ts';
import {
  renderPurchasePriceChart,
  type PurchasePriceChartOptions,
  type PurchasePriceSeries,
} from './charts/PurchasePriceRechart.tsx';

declare global {
  interface Window {
    renderCategoryPieChart?: (
      container: HTMLElement | null,
      data: CategorySlice[],
      options?: CategoryPieOptions,
    ) => void;
    renderMarginLineChart?: (
      container: HTMLElement | null,
      series: MarginSeries[],
      options?: MarginLineOptions,
    ) => void;
    renderPurchasePriceChart?: (
      container: HTMLElement | null,
      series: PurchasePriceSeries[],
      options?: PurchasePriceChartOptions,
    ) => void;
    __onD3PieReady?: () => void;
    __onD3MarginReady?: () => void;
    __onD3ProdPriceReady?: () => void;
  }
}

window.renderCategoryPieChart = renderCategoryPieChart;
window.renderMarginLineChart = renderMarginLineChart;
window.renderPurchasePriceChart = renderPurchasePriceChart;
if (typeof window.__onD3PieReady === 'function') {
  window.__onD3PieReady();
}
if (typeof window.__onD3MarginReady === 'function') {
  window.__onD3MarginReady();
}
if (typeof window.__onD3ProdPriceReady === 'function') {
  window.__onD3ProdPriceReady();
}

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(<App />);
}
