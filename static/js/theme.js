(function () {
    var KEY = 'classroom_ui_theme';

    function normalize(theme) {
        return theme === 'christmas' ? 'christmas' : 'default';
    }

    function readTheme() {
        try {
            return normalize(localStorage.getItem(KEY));
        } catch (err) {
            return 'default';
        }
    }

    function markOptions(theme) {
        document.querySelectorAll('[data-theme-option]').forEach(function (btn) {
            var active = btn.getAttribute('data-theme-option') === theme;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-checked', active ? 'true' : 'false');
        });
    }

    function applyTheme(theme) {
        var next = normalize(theme);
        document.documentElement.setAttribute('data-theme', next);
        try {
            localStorage.setItem(KEY, next);
        } catch (err) {}
        markOptions(next);
        return next;
    }

    window.ClassroomTheme = {
        key: KEY,
        get: readTheme,
        set: applyTheme
    };

    document.addEventListener('DOMContentLoaded', function () {
        applyTheme(readTheme());
    });
})();
