describe('choosing a theme', () => {
    const {
        nextTheme,
        readTheme,
        storeTheme,
        applyTheme,
        THEME_KEY
    } = require('../theme');

    beforeEach(() => {
        localStorage.clear();
        delete document.documentElement.dataset.theme;
    });

    test('should move from Auto to Light to Dark and back to Auto', () => {
        expect(nextTheme('auto')).toBe('light');
        expect(nextTheme('light')).toBe('dark');
        expect(nextTheme('dark')).toBe('auto');
    });

    test('should read Auto when nothing, or something unknown, is stored', () => {
        expect(readTheme()).toBe('auto');
        localStorage.setItem(THEME_KEY, 'purple');
        expect(readTheme()).toBe('auto');
    });

    test('should keep Light and Dark, and forget Auto', () => {
        storeTheme('dark');
        expect(readTheme()).toBe('dark');
        storeTheme('auto');
        expect(localStorage.getItem(THEME_KEY)).toBeNull();
    });

    test('should set data-theme for a picked theme and remove it for Auto', () => {
        applyTheme('dark');
        expect(document.documentElement.dataset.theme).toBe('dark');
        applyTheme('auto');
        expect(document.documentElement.dataset.theme).toBeUndefined();
    });

    test('should give the theme-color tags the picked colour, then restore them', () => {
        document.head.innerHTML =
            '<meta name="theme-color" content="#FFFFFF" media="(prefers-color-scheme: light)">' +
            '<meta name="theme-color" content="#151515" media="(prefers-color-scheme: dark)">';
        applyTheme('dark');
        const metas = [...document.querySelectorAll('meta[name="theme-color"]')];
        expect(metas.map(meta => meta.content)).toEqual(['#151515', '#151515']);
        applyTheme('auto');
        expect(metas.map(meta => meta.content)).toEqual(['#FFFFFF', '#151515']);
    });
});
