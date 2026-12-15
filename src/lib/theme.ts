import { theme as antdTheme, type ThemeConfig } from 'antd';

export const orionTheme: ThemeConfig = {
  token: {
    colorPrimary: '#1D4ED8',       // Keskin kurumsal safir mavi
    colorInfo: '#1D4ED8',
    colorSuccess: '#059669',
    colorWarning: '#D97706',
    colorError: '#DC2626',
    colorTextBase: '#0F172A',      // Derin mürekkep siyahı
    colorBgBase: '#FFFFFF',
    fontFamily: 'var(--font-inter), -apple-system, BlinkMacSystemFont, sans-serif',
    borderRadius: 6,
    controlHeight: 42,
    boxShadowSecondary: '0 10px 30px -10px rgba(15, 23, 42, 0.08)',
  },
  components: {
    Button: {
      fontWeight: 600,
      controlHeightLG: 48,
      paddingInlineLG: 28,
      primaryShadow: '0 4px 14px 0 rgba(29, 78, 216, 0.25)',
    },
    Card: {
      borderRadiusLG: 12,
      paddingLG: 28,
    },
    Input: {
      activeBorderColor: '#1D4ED8',
      hoverBorderColor: '#3B82F6',
    },
    Table: {
      headerBg: '#F8FAFC',
      headerColor: '#334155',
      headerSplitColor: 'transparent',
    },
  },
};

/** Herkese açık sayfadaki (koyu, uzay temalı) antd bileşenleri için tema */
export const orionDarkTheme: ThemeConfig = {
  algorithm: antdTheme.darkAlgorithm,
  token: {
    colorPrimary: '#9cc0ff',
    colorInfo: '#9cc0ff',
    colorBgBase: '#05070f',
    colorBgContainer: 'rgba(255,255,255,0.04)',
    colorBgElevated: '#0d1222',
    colorBorder: 'rgba(255,255,255,0.12)',
    colorTextBase: '#e2e8f0',
    colorTextPlaceholder: '#64748b',
    fontFamily: 'var(--font-inter), -apple-system, BlinkMacSystemFont, sans-serif',
    borderRadius: 12,
    controlHeight: 46,
  },
  components: {
    Input: { activeBorderColor: '#9cc0ff', hoverBorderColor: 'rgba(255,255,255,0.3)' },
    Select: { optionSelectedBg: 'rgba(156,192,255,0.15)' },
    Form: { labelColor: '#cbd5e1' },
    Modal: { contentBg: '#0a0e1c', headerBg: '#0a0e1c' },
    Drawer: { colorBgElevated: '#0a0e1c' },
  },
};
