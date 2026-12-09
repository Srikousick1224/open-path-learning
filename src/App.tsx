import { useEffect, useMemo, useState } from "react";
import { paths, type Locale, type Week } from "./data/paths";
import { translations, type TranslationKey } from "./i18n/translations";

type ProgressState = {
  version: 1;
  completed: Record<string, boolean>;
  savedResources: string[];
  notes: Record<string, string>;
  projectLinks: Record<string, string>;
};

const STORAGE_KEY = "open-path-progress-v1";
const LANGUAGE_KEY = "open-path-language";

function emptyProgress(): ProgressState {
  return { version: 1, completed: {}, savedResources: [], notes: {}, projectLinks: {} };
}

function readProgress(): ProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyProgress();
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      version: 1,
      completed: parsed.completed ?? {},
      savedResources: Array.isArray(parsed.savedResources) ? parsed.savedResources : [],
      notes: parsed.notes ?? {},
      projectLinks: parsed.projectLinks ?? {},
    };
  } catch {
    return emptyProgress();
  }
}

function readLocale(): Locale {
  try {
    return window.localStorage.getItem(LANGUAGE_KEY) === "es" ? "es" : "en";
  } catch {
    return "en";
  }
}

function getChecks(week: Week) {
  return [
    ...week.steps.map((step) => ({ id: step.id, title: step.title })),
    ...week.project.criteria.map((criterion) => ({ id: criterion.id, title: criterion.text })),
  ];
}

function toMarkdown(locale: Locale, progress: ProgressState, completedCount: number, totalCount: number) {
  const path = paths[locale];
  const t = (key: TranslationKey) => translations[locale][key];
  const percent = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);
  const lines = [
    "# " + path.title + " — " + t("exportTitle"),
    "",
    "> " + path.subtitle,
    "",
    "**" + t("exportOverall") + ":** " + percent + "% (" + completedCount + " " + t("stepsOf") + " " + totalCount + " " + t("stepsCount") + ")",
    "",
  ];

  for (const week of path.weeks) {
    lines.push("## " + week.label + ": " + week.title, "", week.outcome, "", "### " + t("exportPractice"));
    for (const step of week.steps) {
      lines.push("- [" + (progress.completed[step.id] ? "x" : " ") + "] " + step.title);
    }
    lines.push("", "### " + t("exportBuild") + ": " + week.project.title);
    lines.push(week.project.brief, "");
    for (const criterion of week.project.criteria) {
      lines.push("- [" + (progress.completed[criterion.id] ? "x" : " ") + "] " + criterion.text);
    }
    lines.push(
      "",
      "### " + t("exportNotes"),
      "",
      progress.notes[week.id]?.trim() || "_" + t("exportNoNotes") + "_",
      "",
      "### " + t("exportProjectLink"),
      "",
      progress.projectLinks[week.id]?.trim() || "_" + t("exportNoLink") + "_",
      "",
    );
  }

  const saved = path.weeks.flatMap((week) => week.resources).filter((resource) => progress.savedResources.includes(resource.id));
  lines.push("## " + t("exportSaved"), "");
  if (saved.length) {
    for (const resource of saved) lines.push("- [" + resource.title + "](" + resource.href + ") — " + resource.publisher);
  } else {
    lines.push("_" + t("exportNoSaved") + "_");
  }
  lines.push("", "---", t("exportFooter"));
  return lines.join("\n");
}

function downloadProgress(markdown: string) {
  const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "open-path-progress-" + new Date().toISOString().slice(0, 10) + ".md";
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="m5 10 3.2 3.2L15.5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChevronIcon({ expanded }: { expanded: boolean }) {
  return (
    <svg className={expanded ? "chevron chevron--expanded" : "chevron"} aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function App() {
  const [locale, setLocale] = useState<Locale>(readLocale);
  const [progress, setProgress] = useState<ProgressState>(readProgress);
  const [openWeek, setOpenWeek] = useState("week-1");
  const [justExported, setJustExported] = useState(false);
  const [showSavedResources, setShowSavedResources] = useState(false);

  const t = (key: TranslationKey) => translations[locale][key];
  const path = paths[locale];
  const allChecks = useMemo(() => path.weeks.flatMap(getChecks), [path.weeks]);
  const completedCount = allChecks.filter((item) => progress.completed[item.id]).length;
  const totalCount = allChecks.length;
  const percent = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);
  const nextWeek = path.weeks.find((week) => getChecks(week).some((item) => !progress.completed[item.id])) ?? path.weeks[path.weeks.length - 1];
  const savedResources = path.weeks.flatMap((week) => week.resources.map((resource) => ({ ...resource, weekTitle: week.title })))
    .filter((resource) => progress.savedResources.includes(resource.id));

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // The app remains usable if browser storage is unavailable.
    }
  }, [progress]);

  useEffect(() => {
    try {
      window.localStorage.setItem(LANGUAGE_KEY, locale);
      document.documentElement.lang = locale;
    } catch {
      document.documentElement.lang = locale;
    }
  }, [locale]);

  const toggleCheck = (id: string) => {
    setProgress((current) => ({
      ...current,
      completed: { ...current.completed, [id]: !current.completed[id] },
    }));
  };

  const toggleSaved = (id: string) => {
    setProgress((current) => ({
      ...current,
      savedResources: current.savedResources.includes(id)
        ? current.savedResources.filter((savedId) => savedId !== id)
        : [...current.savedResources, id],
    }));
  };

  const updateNote = (weekId: string, value: string) => {
    setProgress((current) => ({ ...current, notes: { ...current.notes, [weekId]: value } }));
  };

  const updateProjectLink = (weekId: string, value: string) => {
    setProgress((current) => ({ ...current, projectLinks: { ...current.projectLinks, [weekId]: value } }));
  };

  const exportMarkdown = () => {
    downloadProgress(toMarkdown(locale, progress, completedCount, totalCount));
    setJustExported(true);
    window.setTimeout(() => setJustExported(false), 2200);
  };

  const continueLearning = () => {
    setOpenWeek(nextWeek.id);
    window.requestAnimationFrame(() => document.getElementById("week-card-" + nextWeek.id)?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const toggleSavedShelf = () => {
    const nextVisible = !showSavedResources;
    setShowSavedResources(nextVisible);
    if (nextVisible) {
      window.requestAnimationFrame(() => document.getElementById("saved-resources")?.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  };

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-inner">
          <div className="topbar">
            <a className="wordmark" href="#top" aria-label={t("home")}>
              <span className="wordmark-mark" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><path d="M7 24h6a4 4 0 0 0 4-4v-7a4 4 0 0 1 4-4h4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/><circle cx="25" cy="9" r="2.5" fill="#61E6B2"/></svg></span>
              <span>{t("brand")}</span>
            </a>
            <div className="header-actions">
              <label className="language-picker">
                <span className="sr-only">{t("language")}</span>
                <select value={locale} onChange={(event) => setLocale(event.target.value as Locale)} aria-label={t("language")}>
                  <option value="en">{t("english")}</option>
                  <option value="es">{t("spanish")}</option>
                </select>
              </label>
              <button className="button button--library" type="button" onClick={toggleSavedShelf} aria-label={t("savedResourcesAction") + " (" + savedResources.length + ")"} aria-expanded={showSavedResources} aria-controls="saved-resources">
                <span className="library-icon" aria-hidden="true">▤</span>
                <span>{t("savedResourcesAction")}</span>
                <span className="library-count">{savedResources.length}</span>
              </button>
              <button className="button button--export" type="button" onClick={exportMarkdown}>
                <span className="export-icon" aria-hidden="true">↓</span>
                <span className="export-label">{justExported ? t("exported") : t("export")}</span>
              </button>
            </div>
          </div>

          <div className="sticky-goal" id="top">
            <div className="goal-label-row">
              <span className="goal-label">{t("currentGoal")}</span>
              <span className="goal-percent">{percent}% <span>{t("completed")}</span></span>
            </div>
            <div className="sticky-progress-track" role="progressbar" aria-label={t("progress")} aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
              <span className="sticky-progress-fill" style={{ width: percent + "%" }} />
            </div>
            <p className="sticky-goal-title">{path.title}</p>
          </div>
        </div>
      </header>

      <main className="page-content">
        <section className="intro-section" aria-labelledby="path-title">
          <div className="intro-copy">
            <p className="eyebrow"><span className="eyebrow-dot" />{t("eyebrow")}</p>
            <h1 id="path-title">{path.title}</h1>
            <p className="path-subtitle">{path.subtitle}</p>
            <p className="path-promise">{path.promise}</p>
            <div className="hero-actions">
              <button className="button button--primary" type="button" onClick={continueLearning}>
                <span>{percent === 100 ? t("reviewPath") : t("continueLearning")}</span>
                <span className="button-arrow" aria-hidden="true">↗</span>
              </button>
              <span className="hero-progress-note">{completedCount} {t("stepsOf")} {totalCount} {t("stepsCount")}</span>
            </div>
          </div>
          <div className="intro-aside">
            <div className="illustration-card" aria-hidden="true">
              <div className="illustration-sun" />
              <div className="illustration-hill illustration-hill--back" />
              <div className="illustration-hill illustration-hill--front" />
              <div className="illustration-path" />
              <div className="illustration-flag"><span>01</span></div>
              <span className="illustration-spark illustration-spark--one">✳</span>
              <span className="illustration-spark illustration-spark--two">✳</span>
            </div>
            <p className="aside-caption">{path.audience}</p>
          </div>
          <div className="path-stats" aria-label={path.weeks.length + " " + t("weeks") + ", " + path.weeks.flatMap((week) => week.resources).length + " " + t("resources") + ", 4 " + t("projectCount")}>
            <span><strong>04</strong> {t("weeks")}</span>
            <i />
            <span><strong>{path.weeks.flatMap((week) => week.resources).length}</strong> {t("resources")}</span>
            <i />
            <span><strong>04</strong> {t("projectCount")}</span>
          </div>
        </section>

        <section className="path-overview" aria-label={t("progress")}>
          <div className="overview-copy">
            <span className="overview-icon" aria-hidden="true"><CheckIcon /></span>
            <div>
              <h2>{percent === 0 ? t("startHere") : completedCount + " " + t("stepsOf") + " " + totalCount + " " + t("stepsCount")}</h2>
              <p>{percent === 0 ? t("startHereBody") : percent + "% " + t("completed") + " · " + t("tip")}</p>
            </div>
          </div>
          <div className="overview-progress" aria-hidden="true">
            <div className="overview-progress-meta"><span>{t("progress")}</span><strong>{percent}%</strong></div>
            <div className="overview-track"><span className="overview-fill" style={{ width: percent + "%" }} /></div>
          </div>
        </section>

        {showSavedResources && (
          <section className="saved-shelf" id="saved-resources" aria-labelledby="saved-title">
            <div className="saved-shelf-heading">
              <div>
                <span className="section-kicker">{t("savedShelfKicker")}</span>
                <h2 id="saved-title">{t("savedResourcesTitle")}</h2>
                <p>{t("savedResourcesHint")}</p>
              </div>
              <button className="shelf-close" type="button" onClick={() => setShowSavedResources(false)} aria-label={t("closeSavedShelf")}>×</button>
            </div>
            {savedResources.length > 0 ? (
              <div className="saved-shelf-list">
                {savedResources.map((resource) => (
                  <article className="saved-shelf-item" key={resource.id}>
                    <a href={resource.href} target="_blank" rel="noopener noreferrer">
                      <span className="saved-item-title">{resource.title}</span>
                      <span className="saved-item-meta">{resource.weekTitle} · {resource.publisher}</span>
                    </a>
                    <button type="button" onClick={() => toggleSaved(resource.id)}>{t("removeFromSavedShelf")}</button>
                  </article>
                ))}
              </div>
            ) : (
              <p className="saved-shelf-empty">{t("savedShelfEmpty")}</p>
            )}
          </section>
        )}

        <div className="section-heading">
          <div>
            <span className="section-kicker">{t("weeksRange")}</span>
            <h2>{t("practice")} <span className="heading-divider">/</span> {t("build")}</h2>
          </div>
          <p>{t("tip")}</p>
        </div>

        <section className="week-list" aria-label={path.title}>
          {path.weeks.map((week, index) => (
            <WeekCard
              key={week.id}
              week={week}
              index={index}
              locale={locale}
              progress={progress}
              expanded={openWeek === week.id}
              onToggleExpanded={() => setOpenWeek((current) => current === week.id ? "" : week.id)}
              onToggleCheck={toggleCheck}
              onToggleSaved={toggleSaved}
              onUpdateNote={updateNote}
              onUpdateProjectLink={updateProjectLink}
            />
          ))}
        </section>

        <footer className="page-footer">
          <div className="footer-brand"><span className="wordmark-mark" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><path d="M7 24h6a4 4 0 0 0 4-4v-7a4 4 0 0 1 4-4h4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/><circle cx="25" cy="9" r="2.5" fill="#61E6B2"/></svg></span><span>{t("brand")}</span></div>
          <p>{t("footerPrivacy")}</p>
          <span>{t("footerMade")}</span>
        </footer>
      </main>
    </div>
  );
}

type WeekCardProps = {
  week: Week;
  index: number;
  locale: Locale;
  progress: ProgressState;
  expanded: boolean;
  onToggleExpanded: () => void;
  onToggleCheck: (id: string) => void;
  onToggleSaved: (id: string) => void;
  onUpdateNote: (weekId: string, value: string) => void;
  onUpdateProjectLink: (weekId: string, value: string) => void;
};

function WeekCard({
  week,
  index,
  locale,
  progress,
  expanded,
  onToggleExpanded,
  onToggleCheck,
  onToggleSaved,
  onUpdateNote,
  onUpdateProjectLink,
}: WeekCardProps) {
  const t = (key: TranslationKey) => translations[locale][key];
  const checks = getChecks(week);
  const done = checks.filter((item) => progress.completed[item.id]).length;
  const weekPercent = Math.round((done / checks.length) * 100);
  const status = weekPercent === 100 ? t("weekComplete") : done > 0 ? t("weekInProgress") : t("weekUpNext");
  const weekCountLabel = week.label + " " + t("weekProgress");
  const weekTitleLabel = t("projectLinkLabel") + " " + week.title;

  return (
            <article className={"week-card" + (expanded ? " week-card--expanded" : "") + (weekPercent === 100 ? " week-card--complete" : "")} id={"week-card-" + week.id}>
      <button
        className="week-card-heading"
        type="button"
        onClick={onToggleExpanded}
        aria-expanded={expanded}
        aria-controls={"week-content-" + week.id}
      >
        <span className="week-number">{weekPercent === 100 ? <CheckIcon /> : String(index + 1).padStart(2, "0")}</span>
        <span className="week-title-group">
          <span className="week-label">{week.label} <span className="week-focus-dot">·</span> {week.focus}</span>
          <span className="week-title">{week.title}</span>
          <span className="week-outcome">{week.outcome}</span>
        </span>
        <span className={"week-status" + (weekPercent === 100 ? " week-status--complete" : "")}>
          <span className="status-dot" />{status}
        </span>
        <span className="week-count">{done}/{checks.length}</span>
        <span className="week-chevron"><ChevronIcon expanded={expanded} /></span>
      </button>

      {expanded && (
        <div className="week-card-content" id={"week-content-" + week.id}>
          <div className="week-progress-row">
            <span>{t("weekProgress")}</span>
            <strong>{weekPercent}%</strong>
            <div className="week-progress-track" role="progressbar" aria-label={weekCountLabel} aria-valuenow={weekPercent} aria-valuemin={0} aria-valuemax={100}>
              <span className="week-progress-fill" style={{ width: weekPercent + "%" }} />
            </div>
          </div>

          <section className="content-section learn-section" aria-labelledby={week.id + "-learn"}>
            <div className="content-section-heading">
              <span className="section-icon section-icon--learn" aria-hidden="true">↗</span>
              <div>
                <p className="content-kicker">{t("learn")}</p>
                <h3 id={week.id + "-learn"}>{t("learningResources")}</h3>
              </div>
            </div>
            <p className="content-hint">{t("learningResourcesHint")}</p>
            <div className="resource-list">
              {week.resources.map((resource) => {
                const isSaved = progress.savedResources.includes(resource.id);
                return (
                  <article className="resource-card" key={resource.id}>
                    <a className="resource-link" href={resource.href} target="_blank" rel="noopener noreferrer" aria-label={resource.title + " — " + resource.publisher + ", " + resource.minutes + " " + t("min")}>
                      <span className="resource-main">
                        <span className="resource-title">{resource.title}</span>
                        <span className="resource-description">{resource.description}</span>
                        <span className="resource-meta"><span>{resource.publisher}</span><i />{resource.minutes} {t("min")}<i />{resource.format}</span>
                      </span>
                      <span className="resource-arrow" aria-hidden="true">↗</span>
                    </a>
                    <button
                      className={"save-button" + (isSaved ? " save-button--active" : "")}
                      type="button"
                      onClick={() => onToggleSaved(resource.id)}
                      aria-label={(isSaved ? t("removeSaved") : t("saveResource")) + ": " + resource.title}
                      aria-pressed={isSaved}
                    >
                      <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                        <path d="M5.5 3.5h9v13l-4.5-2.8-4.5 2.8v-13Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                      </svg>
                      <span>{isSaved ? t("saved") : t("saveResource")}</span>
                    </button>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="content-section practice-section" aria-labelledby={week.id + "-practice"}>
            <div className="content-section-heading">
              <span className="section-icon section-icon--practice" aria-hidden="true"><CheckIcon /></span>
              <div>
                <p className="content-kicker">{t("practice")}</p>
                <h3 id={week.id + "-practice"}>{week.outcome}</h3>
              </div>
            </div>
            <div className="checklist">
              {week.steps.map((step, stepIndex) => (
                <label className={"check-row" + (progress.completed[step.id] ? " check-row--complete" : "")} key={step.id}>
                  <input type="checkbox" checked={Boolean(progress.completed[step.id])} onChange={() => onToggleCheck(step.id)} />
                  <span className="custom-checkbox" aria-hidden="true"><CheckIcon /></span>
                  <span className="check-copy">
                    <span className="check-title"><span className="check-index">{String(stepIndex + 1).padStart(2, "0")}</span>{step.title}</span>
                    <span className="check-detail">{step.detail}</span>
                  </span>
                  <span className="step-time">{step.minutes} {t("min")}</span>
                </label>
              ))}
            </div>
          </section>

          <section className="build-section" aria-labelledby={week.id + "-build"}>
            <div className="build-heading">
              <span className="content-kicker">{t("build")}</span>
              <span className="build-stamp">{t("projectTag")} {String(index + 1).padStart(2, "0")}</span>
            </div>
            <h3 id={week.id + "-build"}>{week.project.title}</h3>
            <p className="build-brief">{week.project.brief}</p>
            <p className="criteria-label">{t("acceptance")}</p>
            <div className="criteria-list">
              {week.project.criteria.map((criterion) => (
                <label className={"criterion-row" + (progress.completed[criterion.id] ? " criterion-row--complete" : "")} key={criterion.id}>
                  <input type="checkbox" checked={Boolean(progress.completed[criterion.id])} onChange={() => onToggleCheck(criterion.id)} />
                  <span className="custom-checkbox" aria-hidden="true"><CheckIcon /></span>
                  <span>{criterion.text}</span>
                </label>
              ))}
            </div>
            <div className="project-link-field">
              <label htmlFor={week.id + "-project-link"}>{t("projectLink")} <span>{t("projectLinkHint")}</span></label>
              <input
                id={week.id + "-project-link"}
                type="url"
                inputMode="url"
                placeholder={t("projectLinkPlaceholder")}
                value={progress.projectLinks[week.id] ?? ""}
                onChange={(event) => onUpdateProjectLink(week.id, event.target.value)}
                aria-label={weekTitleLabel}
              />
            </div>
          </section>

          <section className="notes-section" aria-labelledby={week.id + "-notes"}>
            <div className="notes-heading">
              <div>
                <h3 id={week.id + "-notes"}>{t("notes")}</h3>
                <p>{t("notesHint")}</p>
              </div>
              <span aria-hidden="true" className="notes-mark">✳</span>
            </div>
            <textarea
              rows={3}
              value={progress.notes[week.id] ?? ""}
              onChange={(event) => onUpdateNote(week.id, event.target.value)}
              placeholder={t("notesPlaceholder")}
              aria-label={t("notes") + " — " + week.title}
            />
          </section>
        </div>
      )}
    </article>
  );
}

export default App;

