import { useMemo, useState } from 'react';
import { ArrowUpRight, Layers, Sparkles } from 'lucide-react';
import { DEPTH_ZONES } from '../../data/depthZones';
import { PROFILE } from '../../data/profile';
import { SKILL_CATEGORIES, SKILLS, SkillCategoryId } from '../../data/skills';
import { PROJECTS } from '../../data/projects';
import { ZoneSection } from '../layout/ZoneSection';
import { accentStyle } from '../../utils/accentStyle';

interface ShallowAboutSkillsProps {
  onSelectProject: (slug: string) => void;
}

const SHALLOW_ZONE = DEPTH_ZONES[1];

export function ShallowAboutSkills({ onSelectProject }: ShallowAboutSkillsProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | SkillCategoryId>('all');
  const [selectedSkillId, setSelectedSkillId] = useState<string>('fastapi');

  const visibleSkills = useMemo(() => {
    if (activeCategory === 'all') return SKILLS;
    return SKILLS.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  const selectedSkill = useMemo(
    () => SKILLS.find((s) => s.id === selectedSkillId) || SKILLS[0],
    [selectedSkillId]
  );

  const selectedCategoryMeta = useMemo(
    () => SKILL_CATEGORIES.find((c) => c.id === selectedSkill.category),
    [selectedSkill]
  );

  const matchingProjects = useMemo(
    () => PROJECTS.filter((p) => selectedSkill.projectIds.includes(p.id)),
    [selectedSkill]
  );

  return (
    <ZoneSection zone={SHALLOW_ZONE}>
      {/* Asymmetric About Me */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-7 sub-panel rounded-2xl p-6 sm:p-7">
          <h2 id="shallow-heading" className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Engineering From First Principles
          </h2>
          <div className="mt-5 space-y-4 text-stone-200 leading-relaxed text-base">
            {PROFILE.aboutParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-3">
          {PROFILE.focusPillars.map((pillar) => (
            <div
              key={pillar.title}
              style={accentStyle(pillar.accentColor, pillar.accentRgb)}
              data-accent={pillar.accentColor}
              className="sub-panel accent-card rounded-xl p-4"
            >
              <h3 className="accent-title text-sm font-display font-semibold text-amber-200">
                {pillar.title}
              </h3>
              <p className="mt-1.5 text-sm text-stone-300 leading-relaxed">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Skill Ecosystem */}
      <div className="mt-16 pt-12 border-t border-amber-300/15">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-amber-300">
              Interactive Skill Ecosystem
            </div>
            <h3 className="mt-1.5 text-2xl sm:text-3xl font-bold text-white">
              Tools Mapped to Verified Systems
            </h3>
            <p className="mt-2 text-sm text-stone-300 max-w-2xl">
              Select any node to inspect its engineering context and jump directly to the verified projects built with it. No inflated proficiency bars.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by engineering category"
          className="mt-6 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors border ${
              activeCategory === 'all'
                ? 'bg-amber-400/20 text-amber-200 border-amber-300/45'
                : 'bg-[#0B0F19]/80 text-stone-300 border-stone-600/30 hover:border-amber-300/35'
            }`}
          >
            All ({SKILLS.length})
          </button>
          {SKILL_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveCategory(cat.id);
                  const firstInCat = SKILLS.find((s) => s.category === cat.id);
                  if (firstInCat) setSelectedSkillId(firstInCat.id);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors border ${
                  active
                    ? 'bg-amber-400/20 text-amber-200 border-amber-300/45'
                    : 'bg-[#0B0F19]/80 text-stone-300 border-stone-600/30 hover:border-amber-300/35'
                }`}
              >
                {cat.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Ecosystem Grid: Interactive Node Network + Telemetry Inspector */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Skill Nodes */}
          <div className="lg:col-span-7 sub-panel rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between text-xs font-mono text-stone-400 mb-4">
              <span className="inline-flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                <span>Reef Organism Network · Hover or Click Node</span>
              </span>
              <span className="tabular-nums">{visibleSkills.length} nodes</span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {visibleSkills.map((skill) => {
                const isSelected = skill.id === selectedSkill.id;
                const cat = SKILL_CATEGORIES.find((c) => c.id === skill.category);
                const count = skill.projectIds.length;
                return (
                  <button
                    key={skill.id}
                    type="button"
                    onClick={() => setSelectedSkillId(skill.id)}
                    onMouseEnter={() => setSelectedSkillId(skill.id)}
                    className={`group relative flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-left text-xs sm:text-sm transition-all border ${
                      isSelected
                        ? 'bg-amber-400/18 text-white border-amber-300/65 shadow-[0_0_20px_rgba(251,191,36,0.16)]'
                        : 'bg-stone-950/70 text-stone-200 border-stone-700/60 hover:border-amber-300/40 hover:bg-stone-900/80'
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full shrink-0"
                      style={{ backgroundColor: cat?.accent || '#FBBF24' }}
                    />
                    <span className="font-medium">{skill.name}</span>
                    {count > 0 && (
                      <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-stone-900 text-amber-200 tabular-nums">
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Category legend bar */}
            <div className="mt-6 pt-4 border-t border-amber-300/10 flex flex-wrap gap-x-5 gap-y-2 text-[11px] text-stone-400">
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.id} className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: cat.accent }} />
                  <span>{cat.shortLabel}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Skill Telemetry & Project Highlighter */}
          <div className="lg:col-span-5 sub-panel-solid rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <span
                className="text-[11px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full border"
                style={{
                  color: selectedCategoryMeta?.accent || '#FBBF24',
                  borderColor: `${selectedCategoryMeta?.accent || '#FBBF24'}44`,
                  backgroundColor: `${selectedCategoryMeta?.accent || '#FBBF24'}14`,
                }}
              >
                {selectedCategoryMeta?.label}
              </span>
              <span className="text-xs font-mono text-stone-400 tabular-nums">
                {matchingProjects.length} linked {matchingProjects.length === 1 ? 'project' : 'projects'}
              </span>
            </div>

            <h4 className="mt-4 text-xl font-display font-bold text-white">{selectedSkill.name}</h4>
            <p className="mt-2 text-sm text-stone-200 leading-relaxed">{selectedSkill.roleContext}</p>

            {selectedSkill.honestNote && (
              <div className="mt-3 flex items-start gap-2 rounded-lg bg-emerald-950/45 border border-emerald-400/25 px-3 py-2 text-xs text-emerald-100">
                <Sparkles className="w-3.5 h-3.5 text-emerald-300 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{selectedSkill.honestNote}</span>
              </div>
            )}

            <div className="mt-5 pt-4 border-t border-stone-800">
              <div className="text-xs font-mono uppercase tracking-wider text-stone-400 mb-2.5">
                Verified Projects Using {selectedSkill.name}
              </div>

              {matchingProjects.length > 0 ? (
                <div className="space-y-2">
                  {matchingProjects.map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => onSelectProject(project.slug)}
                      style={accentStyle(project.accentColor, project.accentRgb)}
                      data-accent={project.accentColor}
                      className="accent-card w-full flex items-center justify-between gap-3 rounded-xl border border-amber-300/20 bg-stone-950/75 px-3.5 py-2.5 text-left group"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="accent-icon text-[10px] font-mono text-amber-300">
                            {project.stationCode}
                          </span>
                          <span className="accent-title text-sm font-medium text-stone-100 truncate">
                            {project.title}
                          </span>
                        </div>
                        <div className="text-[11px] text-stone-400 truncate">{project.contextBadge}</div>
                      </div>
                      <ArrowUpRight
                        className="accent-icon w-4 h-4 text-stone-400 shrink-0"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-stone-400 leading-relaxed">
                  Used primarily in DSA problem solving (176 C++ LeetCode solutions) or coursework rather than a showcased web repo.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </ZoneSection>
  );
}
