function getUrlForState(state) {
  return state.view === 'game' ? '#game' : '#menu';
}

export function pushHistoryState(state) {
  window.history.pushState(state, '', getUrlForState(state));
}

export function replaceHistoryState(state) {
  window.history.replaceState(state, '', getUrlForState(state));
}

export function initHistory(onPopState) {
  window.addEventListener('popstate', (event) => {
    onPopState(event.state);
  });
}