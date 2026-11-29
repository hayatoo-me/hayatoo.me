import type { SiteConfigs } from '@/types/site.config.d.ts';

const siteConfigs: SiteConfigs = {
  url: 'https://hayatoo.me',
  title: {
    default: 'H.Y.',
    template: '%s | H.Y.',
  },
  description:
    'はやとのサイトです。今何をしているのかなど、ステータスを確認できるよ',
};

export default siteConfigs;
