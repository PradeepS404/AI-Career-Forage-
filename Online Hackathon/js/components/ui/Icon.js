/**
 * Icon Component — Renders Lucide icons from CDN
 * The lucide CDN exposes icon data as arrays of [tag, attrs, children?]
 */
const Icon = ({ name, size = 24, color = 'currentColor', className = '' }) => {
  const ref = React.useRef(null);

  React.useEffect(() => {
    if (!ref.current) return;
    ref.current.innerHTML = '';
    const svgNS = 'http://www.w3.org/2000/svg';

    // Try to get icon from lucide global
    let iconData = null;
    if (window.lucide) {
      // lucide CDN exposes icons via lucide.icons object  
      // Each icon is an array of element descriptors: [[tag, attrs], ...]
      const pascalName = name.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join('');
      const camelName = name.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      
      if (window.lucide.icons) {
        iconData = window.lucide.icons[name] || window.lucide.icons[pascalName] || window.lucide.icons[camelName];
      }
    }

    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', size);
    svg.setAttribute('height', size);
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', color);
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');

    if (iconData && Array.isArray(iconData)) {
      // iconData is array of [tag, attrs, children?]
      const renderElements = (elements, parent) => {
        elements.forEach(el => {
          if (!Array.isArray(el)) return;
          const [tag, attrs, children] = el;
          const elem = document.createElementNS(svgNS, tag);
          if (attrs) Object.entries(attrs).forEach(([k, v]) => elem.setAttribute(k, String(v)));
          if (children && Array.isArray(children)) renderElements(children, elem);
          parent.appendChild(elem);
        });
      };
      renderElements(iconData, svg);
    } else {
      // Fallback: simple circle
      const c = document.createElementNS(svgNS, 'circle');
      c.setAttribute('cx', '12'); c.setAttribute('cy', '12'); c.setAttribute('r', '10');
      svg.appendChild(c);
    }

    ref.current.appendChild(svg);
  }, [name, size, color]);

  return React.createElement('span', {
    ref,
    className: 'inline-flex items-center justify-center shrink-0 ' + className,
    style: { width: size, height: size }
  });
};
window.Icon = Icon;
