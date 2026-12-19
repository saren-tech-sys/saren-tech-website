import './ServiceVisual.css';

export default function ServiceVisual({ services, activeId, onSelect }) {
  return (
    <div className="service-visual-wrapper">
      <div className="service-visual-frame" aria-label="SAREN TECH Services Diagram">
        <div className="service-visual-grid">
          {services.map((service) => {
            const isActive = service.id === activeId;
            const Icon = service.icon;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelect(service.id)}
                className={`visual-node visual-node-${service.visualSlot}${
                  isActive ? ' is-active' : ''
                }`}
                aria-pressed={isActive}
              >
                {Icon && (
                  <span className="visual-node-icon" aria-hidden="true">
                    <Icon />
                  </span>
                )}
                <span className="visual-node-label">{service.visualLabel}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
