import './ProjectItem.css';

export default function ProjectItem({
  project,
  index,
  isVisible,
  isActive,
  itemRef,
}) {
  const { id, title, category, screenshot, description, techStack, liveUrl } =
    project;
  const isReversed = index % 2 === 1;

  return (
    <article
      ref={itemRef}
      data-project-id={id}
      className={`timeline-row${isReversed ? ' is-reversed' : ''}${
        isVisible ? ' is-visible' : ''
      }${isActive ? ' is-active' : ''}`}
    >
      {/* Center Timeline Node + Horizontal Connector */}
      <div className="timeline-node-col" aria-hidden="true">
        <span className="timeline-connector" />
        <span className="timeline-node" />
      </div>

      {/* Laptop Mockup Column */}
      <div className="timeline-laptop-col">
        <div className="timeline-laptop-mockup">
          <div className="timeline-laptop-lid">
            <span className="timeline-laptop-camera" aria-hidden="true" />
            <div className="timeline-laptop-screen">
              <img
                src={screenshot}
                alt={`${title} screenshot`}
                className="timeline-laptop-img"
                loading="lazy"
              />
            </div>
            <span className="timeline-laptop-brand" aria-hidden="true">
              MacBook Pro
            </span>
          </div>
          <div className="timeline-laptop-base" aria-hidden="true">
            <span className="timeline-laptop-notch" />
          </div>
        </div>
      </div>

      {/* Project Details Column */}
      <div className="timeline-info-col">
        <h3 className="timeline-project-title">{title}</h3>
        <p className="timeline-project-category">({category})</p>
        <p className="timeline-project-desc">{description}</p>

        <ul className="timeline-tech-list">
          {techStack.map((tech) => (
            <li key={tech} className="timeline-tech-tag">
              #{tech}
            </li>
          ))}
        </ul>

        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="timeline-view-link"
          >
            View Project &#8599;
          </a>
        )}
      </div>
    </article>
  );
}
