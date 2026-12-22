import { useEffect, useRef, useState } from 'react';
import { TEAM_DATA } from './teamData';
import { fetchTeamWithFallback } from '../../utils/siteContent';
import CircularOrbit from './CircularOrbit';
import TeamContent from './TeamContent';
import './Team.css';

export default function Team() {
  const [members, setMembers] = useState(TEAM_DATA);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let active = true;
    fetchTeamWithFallback().then((list) => {
      if (active && list.length > 0) {
        setMembers(list);
        setActiveIndex((prev) => (prev < list.length ? prev : 0));
      }
    });
    return () => {
      active = false;
    };
  }, []);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 768px)').matches
      : true
  );
  const sectionRef = useRef(null);
  const centerTrackRef = useRef(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    let rafId = null;

    const runScrollUpdate = () => {
      rafId = null;
      const section = sectionRef.current;
      const centerTrack = centerTrackRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const totalTrack = section.offsetHeight - window.innerHeight;
      if (totalTrack <= 0) return;

      const scrolled = Math.min(Math.max(-rect.top, 0), totalTrack);
      const progress = scrolled / totalTrack;

      if (centerTrack) {
        const maxCenterScroll =
          centerTrack.scrollHeight - centerTrack.clientHeight;
        if (maxCenterScroll > 0) {
          centerTrack.scrollTop = progress * maxCenterScroll;
        }
      }

      const nextIndex = Math.min(
        members.length - 1,
        Math.round(progress * (members.length - 1))
      );

      setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(runScrollUpdate);
    };

    const setupScroll = () => {
      setIsDesktop(mediaQuery.matches);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);

      handleScroll();
      window.addEventListener('scroll', handleScroll, { passive: true });
      window.addEventListener('resize', handleScroll, { passive: true });
    };

    setupScroll();
    mediaQuery.addEventListener('change', setupScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      mediaQuery.removeEventListener('change', setupScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [members]);

  const handleSelectMember = (index) => {
    setActiveIndex(index);
    const section = sectionRef.current;
    if (section && members.length > 1) {
      const totalTrack = section.offsetHeight - window.innerHeight;
      if (totalTrack <= 0) return;
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const targetY =
        sectionTop + (index / (members.length - 1)) * totalTrack;

      if (window.__lenis) {
        window.__lenis.scrollTo(targetY, { duration: 1.0 });
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    }
  };

  const activeMember = members[activeIndex] || members[0];

  return (
    <section
      ref={sectionRef}
      className="saren-team-section"
      id="team"
      aria-label="Our Team"
    >
      <div className="saren-team-sticky">
        <div className="saren-team-layout">
          {/* LEFT: Large Half-Circular Navigation */}
          <div className="saren-team-left">
            <CircularOrbit
              members={members}
              activeIndex={activeIndex}
              onSelect={handleSelectMember}
            />
          </div>

          {/* CENTER: Bottom -> Center -> Top Sliding Team Member Content */}
          <div ref={centerTrackRef} className="saren-team-center">
            {isDesktop ? (
              <div className="team-center-track">
                {members.map((member, index) => (
                  <div
                    key={member.id}
                    className={`team-center-slide${
                      index === activeIndex ? ' is-active' : ''
                    }`}
                  >
                    <TeamContent member={member} />
                  </div>
                ))}
              </div>
            ) : (
              <TeamContent member={activeMember} />
            )}
          </div>

          {/* RIGHT: Active Team Member Photograph */}
          <div className="saren-team-right">
            <div key={activeMember.id} className="team-photo-stage">
              {activeMember.image ? (
                <img
                  src={activeMember.image}
                  alt={activeMember.name}
                  className="team-photo-img"
                />
              ) : (
                <div className="team-photo-placeholder">
                  <span className="team-photo-number">{activeMember.number}</span>
                  <span className="team-photo-initials">
                    {activeMember.initials}
                  </span>
                  <span className="team-photo-hint">Profile Photo</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
