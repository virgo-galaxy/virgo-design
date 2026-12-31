import { Kbd } from '@virgo-design/ui';
import { useTranslation } from 'react-i18next';

import { ArticleSection } from '@/components/docs/ArticleSection';
import {
  ComponentExample,
  ComponentExampleRuntimeControl,
  ComponentExampleRuntimeProvider,
} from '@/components/docs/ComponentExample';
import { ReferenceSpecimen } from '@/components/docs/ReferenceSpecimen';
import { kbdExamples } from '@/examples/components/kbd/examples';

import { ComponentPageMetadata } from '../../components/ComponentPageMetadata';

export function KbdPage() {
  const { t } = useTranslation();

  return (
    <ComponentExampleRuntimeProvider>
      <article className="component-page" id="kbd-page">
        <section className="overview" id="overview" data-docs-section="overview">
          <div className="overview-copy">
            <ComponentPageMetadata />
            <h1>Kbd</h1>
            <p>{t('components.kbd.description')}</p>
          </div>
          <ReferenceSpecimen>
            <ReferenceSpecimen.Toolbar>
              <span>{t('components.kbd.referenceSpecimen')}</span>
              <code>Kbd · Kbd.Group</code>
            </ReferenceSpecimen.Toolbar>
            <ReferenceSpecimen.Stage>
              <Kbd.Group aria-label={t('components.kbd.command')}>
                <Kbd>⌘</Kbd>
                <Kbd>⇧</Kbd>
                <Kbd>P</Kbd>
              </Kbd.Group>
            </ReferenceSpecimen.Stage>
            <ReferenceSpecimen.Caption>
              <span>{t('components.kbd.keyboard')}</span>
              <ComponentExampleRuntimeControl />
            </ReferenceSpecimen.Caption>
          </ReferenceSpecimen>
        </section>

        <ArticleSection
          id="actions"
          index="01"
          title={t('components.kbd.actions')}
          description={t('components.kbd.exampleDescription')}
        >
          <ComponentExample example={kbdExamples.actions} showCaption={false} />
        </ArticleSection>
      </article>
    </ComponentExampleRuntimeProvider>
  );
}
