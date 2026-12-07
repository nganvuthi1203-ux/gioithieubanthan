(function () {
    const authKey = 'siteAuthenticated';
    const currentPage = window.location.pathname.split('/').pop().toLowerCase();
    const isAuthenticated =
        sessionStorage.getItem(authKey) === 'true' ||
        localStorage.getItem(authKey) === 'true';

    if (currentPage === 'login.html') {
        if (isAuthenticated) {
            window.location.replace('index.html');
        }
        return;
    }

    if (currentPage === 'logout.html') {
        return;
    }

    function requireAuthentication() {
        const hasSession =
            sessionStorage.getItem(authKey) === 'true' ||
            localStorage.getItem(authKey) === 'true';

        if (!hasSession) {
            window.location.replace('login.html');
        }
    }

    if (!isAuthenticated) {
        window.location.replace('login.html');
    }

    window.addEventListener('pageshow', requireAuthentication);
})();
