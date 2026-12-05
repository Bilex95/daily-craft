import { test, expect } from '@playwright/test';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const indexUrl = pathToFileURL(path.resolve(import.meta.dirname, '../index.html')).href;

test('shows a keyboard focus outline but not a mouse-click outline', async ({ page }) => {
  await page.goto(indexUrl);

  const firstButton = page.getByRole('button', { name: 'Primary' });
  const secondButton = page.getByRole('button', { name: 'Ghost' });

  await page.keyboard.press('Tab');
  await expect(firstButton).toBeFocused();

  const keyboardOutline = await firstButton.evaluate((button) => {
    const style = getComputedStyle(button);
    return {
      focusVisible: button.matches(':focus-visible'),
      outlineStyle: style.outlineStyle,
      outlineWidth: style.outlineWidth,
    };
  });
  expect(keyboardOutline).toEqual({
    focusVisible: true,
    outlineStyle: 'solid',
    outlineWidth: '3px',
  });

  await secondButton.click();

  const mouseOutline = await secondButton.evaluate((button) => {
    const style = getComputedStyle(button);
    return {
      focusVisible: button.matches(':focus-visible'),
      outlineStyle: style.outlineStyle,
    };
  });
  expect(mouseOutline).toEqual({
    focusVisible: false,
    outlineStyle: 'none',
  });
});
