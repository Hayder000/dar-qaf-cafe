import { expect, test } from '@playwright/test';

test.describe('Dar Qaf Café smoke flow', () => {
  test('Arabic default RTL, fast multi-add, header stability at 10+ items, validation outlines, and WhatsApp order builder', async ({
    page,
  }) => {
    // 1. Root redirects to Arabic default with RTL
    await page.goto('/');
    await page.waitForURL('**/ar/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.getByText('نسخة تجريبية')).toBeVisible();
    await expect(page.getByText('تصميم وتطوير: حيدروف')).toBeVisible();

    // Verify no horizontal overflow on Arabic Home
    const overflowAr = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflowAr).toBe(false);

    // Verify empty-basket Home CTA routes to Menu instead of empty checkout
    await page.getByRole('link', { name: 'جهّز طلبك الآن' }).click();
    await page.waitForURL('**/ar/menu/');

    // Measure desktop nav x position before adding 10 items
    const navBoxBefore = await page
      .getByRole('navigation', { name: 'Primary' })
      .boundingBox();

    await page.getByRole('button', { name: 'نباتي صرف' }).click();
    await page.getByLabel('ابحث في القائمة').fill('إثيوبيا');
    await expect(
      page.getByRole('heading', { name: /إثيوبيا ييرغاتشيف/ })
    ).toBeVisible();

    // Rapidly add 10 of the same item via instant inline stepper
    await page.getByRole('button', { name: 'أضف للطلب' }).first().click();
    const increaseBtn = page
      .getByRole('button', { name: /زيادة الكمية:.*إثيوبيا/ })
      .first();
    for (let i = 0; i < 9; i++) {
      await increaseBtn.click();
    }

    await expect(page.getByRole('button', { name: /طلبك/ })).toContainText(
      '10'
    );

    // Confirm header nav position did NOT shift when basket hit 10 items
    const navBoxAfter = await page
      .getByRole('navigation', { name: 'Primary' })
      .boundingBox();
    expect(navBoxBefore).not.toBeNull();
    expect(navBoxAfter).not.toBeNull();
    expect(
      Math.abs((navBoxAfter?.x ?? 0) - (navBoxBefore?.x ?? 0))
    ).toBeLessThanOrEqual(1);

    // Confirm sticky basket wrapper does not block clicks on items parallel to it
    await page.getByRole('button', { name: 'إعادة ضبط الفلاتر' }).click();
    const parallelAddBtn = page
      .getByRole('button', { name: 'أضف للطلب' })
      .first();
    await parallelAddBtn.scrollIntoViewIfNeeded();
    await parallelAddBtn.click();
    await expect(page.getByRole('button', { name: /طلبك/ })).toContainText(
      '11'
    );

    // 3. Switch to English on the same Menu page and confirm cart persists
    await page.getByRole('link', { name: /Switch website language/i }).click();
    await page.waitForURL('**/en/menu/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
    await expect(
      page.getByRole('button', { name: /Your order/ })
    ).toContainText('11');
    await expect(
      page.getByText('Designed and built by Hayderov')
    ).toBeVisible();

    // 4. Open Cart drawer and proceed to WhatsApp order builder
    await page.getByRole('button', { name: /Your order/ }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page
      .getByRole('link', { name: /Review & send via WhatsApp/ })
      .click();
    await page.waitForURL('**/en/contact/');

    // 5. Attempt submit with empty required fields and check clear per-field validation outlines
    await page.getByTestId('whatsapp-send-link').click();
    await expect(page.getByLabel(/Your name/i)).toHaveAttribute(
      'aria-invalid',
      'true'
    );
    await expect(page.getByLabel(/Jordan mobile number/i)).toHaveAttribute(
      'aria-invalid',
      'true'
    );
    await expect(
      page.getByText('Please enter your name before sending.')
    ).toBeVisible();

    // 6. Fill customer details and verify live WhatsApp preview + wa.me link
    await page.getByLabel(/Your name/i).fill('Layla Haddad');
    await page.getByLabel(/Jordan mobile number/i).fill('+962 79 000 0000');

    const preview = page.getByTestId('whatsapp-preview');
    await expect(preview).toContainText('Layla Haddad');
    await expect(preview).toContainText('Ethiopia Yirgacheffe Pour-Over');
    await expect(preview).toContainText('JOD');

    const waHref = await page
      .getByTestId('whatsapp-send-link')
      .getAttribute('href');
    expect(waHref).toBeTruthy();
    expect(waHref).toContain('https://wa.me/962700000000?text=');
    expect(decodeURIComponent(waHref ?? '')).toContain('Layla Haddad');
  });

  test('Story and Gallery lightbox navigation', async ({ page }) => {
    await page.goto('/en/story/');
    await expect(
      page.getByRole('heading', {
        name: /house of stone and coffee/i,
      })
    ).toBeVisible();

    await page.goto('/en/gallery/');
    await page
      .getByRole('button', { name: /Open photo:/i })
      .first()
      .click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await dialog.getByRole('button', { name: 'Next photo' }).click();
    await dialog.getByRole('button', { name: 'Close preview' }).click();
    await expect(dialog).toBeHidden();
  });

  test('Mobile navigation from scrolled menu resets scroll to top cleanly', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/ar/menu/');
    await page.evaluate(() => window.scrollTo(0, 1400));
    await expect
      .poll(() => page.evaluate(() => window.scrollY))
      .toBeGreaterThan(800);

    await page.getByRole('button', { name: 'فتح قائمة التنقل' }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await dialog.getByRole('link', { name: 'قصتنا' }).click();
    await page.waitForURL('**/ar/story/');
    await expect(dialog).toBeHidden();

    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);

    // Confirm narrow iPhone cart item rows do not clip title behind stepper
    await page.goto('/en/menu/');
    await page.getByRole('button', { name: 'Add to order' }).first().click();
    await page.goto('/en/contact/');
    const itemTitleBox = await page
      .getByText('Green Cardamom Cortado')
      .first()
      .boundingBox();
    const decreaseBtnBox = await page
      .getByRole('button', {
        name: /Decrease quantity: Green Cardamom Cortado/,
      })
      .first()
      .boundingBox();
    expect(itemTitleBox).not.toBeNull();
    expect(decreaseBtnBox).not.toBeNull();
    const separatedVertically =
      (itemTitleBox?.y ?? 0) + (itemTitleBox?.height ?? 0) <=
      (decreaseBtnBox?.y ?? 0) + 1;
    const separatedHorizontally =
      (itemTitleBox?.x ?? 0) + (itemTitleBox?.width ?? 0) <=
      (decreaseBtnBox?.x ?? 0) + 1;
    expect(separatedVertically || separatedHorizontally).toBe(true);
  });
});
