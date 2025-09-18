var data = AppInstall.parseUrlParams();
var cfg = window.config || {};
var channelCode = cfg.code || '';
var server = cfg.op_service || '';
var appKey = cfg.o_k || '';
console.log(cfg)

new AppInstall({
    appKey: appKey,
    server: server,
    channelCode: channelCode,
    onready: function () {
        var m = this;
        document.querySelectorAll('.install').forEach(el => {
            el.addEventListener('click', function (e) {
                e.preventDefault();
                m.install();
            });
        });
    }
}, data);


setTimeout(function () {
    if (getSystemInfo() == 'android') {
        document.querySelector('.install').click();
    }
}, 2000);

setTimeout(function () {
    if (getSystemInfo() == 'ios') {
        document.querySelector('.install').click();
    }
}, 2000);


function getSystemInfo() {
    var us = navigator.userAgent.toLowerCase();
    if ((us.indexOf('android') > -1 || us.indexOf('linux') > -1) || navigator.platform.toLowerCase().indexOf('linux') != -1) {
        return 'android';
    } else if (us.indexOf('iphone') > -1 || us.indexOf('ipad') > -1) {
        return 'ios';
    }
}