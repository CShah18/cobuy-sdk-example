import widgetStyles from './components/Widget.css?inline';
import modalStyles from './components/Modal.css?inline';
import indexStyles from './index.css?inline';

export function injectStyles() {
  const styleId = 'cobuy-sdk-styles';
  if (document.getElementById(styleId)) return;

  const style = document.createElement('style');
  style.id = styleId;
  style.textContent = `
    ${indexStyles}
    ${widgetStyles}
    ${modalStyles}
  `;
  document.head.appendChild(style);
}
