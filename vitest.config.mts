import { defineConfig } from 'vitest/config';
import { reactNative } from 'vitest-native';

export default defineConfig({
  plugins: [reactNative()],
  test: {
    include: ['tests/**/*.test.tsx'],
    clearMocks: true,
    restoreMocks: true,
  },
});
