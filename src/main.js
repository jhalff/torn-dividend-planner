import DividendPlanner from './class/DividendPlanner.js';

const currentPage = new URL(window.location.href);
if (currentPage.searchParams.get('sid') === 'stocks') {
  const planner = new DividendPlanner();

  planner.initialize();
}
