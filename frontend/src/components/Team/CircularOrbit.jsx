import './CircularOrbit.css';

export default function CircularOrbit({ members, activeIndex, onSelect }) {
  return (
    <div className="half-orbit-wrapper">
      {/* Desktop & Tablet Half-Circular Orbit */}
      <div className="half-orbit-stage" aria-label="Team circular navigation">
        <div className="half-orbit-label-area">
          <span className="half-orbit-word">TEAM</span>
        </div>

        <div className={`half-orbit-circle orbit-step-${activeIndex}`}>
          {members.map((member, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={member.id}
                type="button"
                onClick={() => onSelect(index)}
                className={`half-orbit-item orbit-slot-${index}${
                  isActive ? ' is-active' : ''
                }`}
                aria-label={`View ${member.name}`}
                aria-pressed={isActive}
              >
                <span className="half-orbit-dot" aria-hidden="true" />
                <span className="half-orbit-number">{member.number}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Compact Numbered Navigation */}
      <div className="mobile-orbit-nav" aria-label="Select team member">
        {members.map((member, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={member.id}
              type="button"
              onClick={() => onSelect(index)}
              className={`mobile-orbit-btn${isActive ? ' is-active' : ''}`}
              aria-pressed={isActive}
            >
              {member.number}
            </button>
          );
        })}
      </div>
    </div>
  );
}
