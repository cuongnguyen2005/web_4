(function () {
    var path = location.pathname;
    var onIndex = /(?:^|\/)index\.html?$/.test(path) || /\/$/.test(path);
    var onOne = /(?:^|\/)1\.html$/.test(path);

    var params = new URLSearchParams(location.search);
    var cc = params.get('channelCode')
        || (window.config && window.config.code)
        || 'XS010';

    if (onIndex) {
        params.set('channelCode', cc);
        location.replace('1.html?' + params.toString() + location.hash);
        return;
    }

    if (onOne && !params.get('channelCode')) {
        params.set('channelCode', cc);
        var next = location.pathname.split('/').pop() + '?' + params.toString() + location.hash;
        history.replaceState(null, '', next);
    }
})();
