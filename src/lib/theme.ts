import type { ThemeConfig } from 'antd';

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