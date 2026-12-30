// Static replacement for ContactDownload.aspx.cs: opens the visitor's e-mail
// program with the form content, then continues to the download page.
(function () {
    var form = document.getElementById('contactForm');
    if (!form) {
        return;
    }
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var get = function (id) {
            return document.getElementById(id).value;
        };
        var body = 'Name: ' + get('yourName') + '\n' +
            'Email: ' + get('yourEmail') + '\n' +
            'Institution: ' + get('yourInstitution') + '\n\n' +
            get('comments');
        window.location.href = 'mailto:' + form.getAttribute('data-mailto') +
            '?subject=' + encodeURIComponent('Message via Mecurer Site') +
            '&body=' + encodeURIComponent(body);
        setTimeout(function () {
            window.location.href = form.getAttribute('data-redirect');
        }, 1000);
    });
})();
