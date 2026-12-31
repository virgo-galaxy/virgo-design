import i18n from 'i18next';
import { useEffect, useState } from 'react';
import { initReactI18next } from 'react-i18next';

import { readPreference, writePreference } from '@/preferences/storage';

import { isAppLocale, type LocalePreference, resolveAppLocale } from './model/locale';

const localeKey = 'virgo-starter:locale';

function readLocale(): LocalePreference {
  const value = readPreference(localeKey);
  return isAppLocale(value) ? value : 'auto';
}

function resolveLocale(preference: LocalePreference) {
  return resolveAppLocale(
    preference,
    typeof window === 'undefined' ? [] : [...navigator.languages, navigator.language],
  );
}

export function initializeLocale(preference = readLocale()) {
  return i18n.use(initReactI18next).init({
    lng: resolveLocale(preference),
    initAsync: false,
    fallbackLng: 'en-US',
    interpolation: { escapeValue: false },
    resources: {
      'en-US': {
        translation: {
          app: {
            dashboard: 'Dashboard',
            workplace: 'Workplace',
            workspace: 'Workspace',
            skipToContent: 'Skip to content',
            globalActions: 'Global actions',
            virgoDesignProHome: 'Virgo Starter home',
            restoreNavigation: 'Restore navigation',
            virgoDesign: 'Virgo Design',
            virgoDesignPro: 'Virgo Starter',
            pro: 'Starter',
            pageBreadcrumb: 'Page breadcrumb',
          },
          sidebar: {
            mainNavigation: 'Main navigation',
            expand: 'Expand sidebar',
            collapse: 'Collapse sidebar',
            closeNavigation: 'Close navigation',
          },
          languageControl: {
            label: 'Language',
            auto: 'Automatically detect',
          },
          appearanceControl: {
            label: 'Appearance',
            system: 'Follow system',
            light: 'Light',
            dark: 'Dark',
          },
          workplaceDescription: 'The home of your workspace.',
          notFound: 'Page not found',
          routeError: 'Something went wrong',
          back: 'Back to Workplace',
        },
      },
      'zh-CN': {
        translation: {
          app: {
            dashboard: '仪表盘',
            workplace: '工作台',
            workspace: '工作区',
            skipToContent: '跳转到内容',
            globalActions: '全局操作',
            virgoDesignProHome: 'Virgo Starter 首页',
            restoreNavigation: '恢复导航',
            virgoDesign: 'Virgo Design',
            virgoDesignPro: 'Virgo Starter',
            pro: 'Starter',
            pageBreadcrumb: '页面面包屑',
          },
          sidebar: {
            mainNavigation: '主导航',
            expand: '展开侧栏',
            collapse: '收起侧栏',
            closeNavigation: '关闭导航',
          },
          languageControl: {
            label: '语言',
            auto: '自动检测',
          },
          appearanceControl: {
            label: '外观',
            system: '跟随系统',
            light: '浅色',
            dark: '深色',
          },
          workplaceDescription: '你的工作区首页。',
          notFound: '找不到页面',
          routeError: '页面加载失败',
          back: '返回工作台',
        },
      },
      'zh-TW': {
        translation: {
          app: {
            dashboard: '儀表板',
            workplace: '工作台',
            workspace: '工作區',
            skipToContent: '跳至內容',
            globalActions: '全域操作',
            virgoDesignProHome: 'Virgo Starter 首頁',
            restoreNavigation: '還原導覽',
            virgoDesign: 'Virgo Design',
            virgoDesignPro: 'Virgo Starter',
            pro: 'Starter',
            pageBreadcrumb: '頁面路徑',
          },
          sidebar: {
            mainNavigation: '主導覽',
            expand: '展開側邊欄',
            collapse: '收合側邊欄',
            closeNavigation: '關閉導覽',
          },
          languageControl: {
            label: '語言',
            auto: '自動偵測',
          },
          appearanceControl: {
            label: '外觀',
            system: '跟隨系統',
            light: '淺色',
            dark: '深色',
          },
          workplaceDescription: '這是你的工作區首頁。',
          notFound: '找不到頁面',
          routeError: '無法載入頁面',
          back: '返回工作台',
        },
      },
      'ja-JP': {
        translation: {
          app: {
            dashboard: 'ダッシュボード',
            workplace: 'ホーム',
            workspace: 'ワークスペース',
            skipToContent: '本文へ移動',
            globalActions: '共通操作',
            virgoDesignProHome: 'Virgo Starter ホーム',
            restoreNavigation: 'ナビゲーションを復元',
            virgoDesign: 'Virgo Design',
            virgoDesignPro: 'Virgo Starter',
            pro: 'Starter',
            pageBreadcrumb: 'パンくずリスト',
          },
          sidebar: {
            mainNavigation: 'メインナビゲーション',
            expand: 'サイドバーを展開',
            collapse: 'サイドバーを折りたたむ',
            closeNavigation: 'ナビゲーションを閉じる',
          },
          languageControl: {
            label: '言語',
            auto: '自動検出',
          },
          appearanceControl: {
            label: '外観',
            system: 'システム設定に合わせる',
            light: 'ライト',
            dark: 'ダーク',
          },
          workplaceDescription: 'ワークスペースのホームです。',
          notFound: 'ページが見つかりません',
          routeError: 'ページを読み込めませんでした',
          back: 'ホームに戻る',
        },
      },
      'ko-KR': {
        translation: {
          app: {
            dashboard: '대시보드',
            workplace: '홈',
            workspace: '워크스페이스',
            skipToContent: '본문으로 건너뛰기',
            globalActions: '공통 작업',
            virgoDesignProHome: 'Virgo Starter 홈',
            restoreNavigation: '탐색 복원',
            virgoDesign: 'Virgo Design',
            virgoDesignPro: 'Virgo Starter',
            pro: 'Starter',
            pageBreadcrumb: '페이지 경로',
          },
          sidebar: {
            mainNavigation: '기본 탐색',
            expand: '사이드바 펼치기',
            collapse: '사이드바 접기',
            closeNavigation: '탐색 닫기',
          },
          languageControl: {
            label: '언어',
            auto: '자동 감지',
          },
          appearanceControl: {
            label: '화면 모드',
            system: '시스템 설정 사용',
            light: '라이트',
            dark: '다크',
          },
          workplaceDescription: '워크스페이스 홈입니다.',
          notFound: '페이지를 찾을 수 없습니다',
          routeError: '페이지를 불러올 수 없습니다',
          back: '홈으로 돌아가기',
        },
      },
    },
  });
}

export function restoreLocale() {
  void i18n.changeLanguage(resolveLocale(readLocale()));
}

export function useAppLocalePreference() {
  const [preference, setPreference] = useState(readLocale);

  useEffect(() => {
    if (preference !== 'auto') return;
    const sync = () => void i18n.changeLanguage(resolveLocale('auto'));
    window.addEventListener('languagechange', sync);
    return () => window.removeEventListener('languagechange', sync);
  }, [preference]);

  function update(next: LocalePreference) {
    setPreference(next);
    writePreference(localeKey, next);
    void i18n.changeLanguage(resolveLocale(next));
  }

  return [preference, update] as const;
}
