
export function createElement(tagName, className = '', text) {
  const element = document.createElement(tagName);

  if (className) {
    element.className = className;
  }

  if (text !== undefined) {
    element.textContent = text;
  }

  return element;
}

export function addTextElement(parent, tagName, className, text) {
  const element = createElement(tagName, className, text);

  parent.appendChild(element);

  return element;
}

export function addStyles(id, styles) {
  if (document.getElementById(id)) {
    return;
  }

  const style = document.createElement('style');

  style.id = id;
  style.textContent = styles;

  document.head.appendChild(style);
}
