import { GithubIcon } from '@virgo-design/icons';
import { useTranslation } from 'react-i18next';

import { skillCommand, skillRepository } from '@/pages/home/model';
import { useSourceCopy } from '@/shared/hooks/use-source-copy';
import { ROUTE_PATHS } from '@/shared/routes/route-config';
import { HighlightedCodeBlock } from '@/shared/ui/highlighted-code-block/HighlightedCodeBlock';
import { SourceCopyButton } from '@/shared/ui/source-copy-button/SourceCopyButton';

import styles from './skill-page.module.scss';

function CopyExample({
  value,
  label,
  command = false,
}: {
  value: string;
  label: string;
  command?: boolean;
}) {
  const { t } = useTranslation();
  const { state, copy } = useSourceCopy(value);
  const hint =
    state === 'success'
      ? t('home.skill.copied')
      : state === 'error'
        ? t('home.command.failed')
        : state === 'pending'
          ? t('home.command.copying')
          : label;
  return (
    <div className={styles.example}>
      {command ? (
        <HighlightedCodeBlock source={value} language="bash" dir="ltr" />
      ) : (
        <blockquote>{value}</blockquote>
      )}
      <SourceCopyButton label={label} hint={hint} state={state} onCopy={copy} />
      <span role="status" className={styles.status}>
        {state !== 'idle' && hint}
      </span>
    </div>
  );
}

export function SkillPage() {
  const { t } = useTranslation();
  return (
    <article className={styles.page}>
      <header>
        <a className={styles.repository} href={skillRepository}>
          <GithubIcon size={17} aria-hidden="true" />
          virgo-galaxy/virgo-design
        </a>
        <h1>{t('home.skill.title')}</h1>
        <p>{t('home.skill.description')}</p>
      </header>
      <section>
        <h2>{t('home.skill.install')}</h2>
        <p>{t('home.skill.instructions')}</p>
        <CopyExample value={skillCommand} label={t('home.skill.copyInstall')} command />
      </section>
      <section>
        <h2>{t('home.skill.try')}</h2>
        <CopyExample value={t('home.skill.prompt')} label={t('home.skill.copyPrompt')} />
        <p>{t('home.skill.details')}</p>
      </section>
      <footer>
        <a href={skillRepository}>{t('home.skill.source')}</a>
        <a href={ROUTE_PATHS.skill + '/SKILL.md'}>SKILL.md</a>
        <a href="/llms.txt">llms.txt</a>
      </footer>
    </article>
  );
}
