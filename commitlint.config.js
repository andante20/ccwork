export default {
  extends: ['@commitlint/config-conventional'],
  plugins: [
    {
      rules: {
        'body-min-line-count': ({ body }) => {
          if (!body) {
            return [false, '본문(body)은 최소 2줄 이상 작성해야 합니다'];
          }
          const lines = body.split('\n').filter((line) => line.trim() !== '');
          return [
            lines.length >= 2,
            `본문(body)은 최소 2줄 이상 작성해야 합니다 (현재 ${lines.length}줄)`,
          ];
        },
      },
    },
  ],
  rules: {
    'subject-empty': [2, 'never'],
    'subject-case': [0],
    'body-min-line-count': [2, 'always'],
  },
};
