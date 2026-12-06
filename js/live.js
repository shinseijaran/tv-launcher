// ES5 only (Tizen 5.5, Chrome 69 engine): no ?. / ?? and no flex gap.
(function () {
    'use strict';
    var KEY = { LEFT: 37, UP: 38, RIGHT: 39, DOWN: 40, ENTER: 13, BACK: 10009, BACKSPACE: 8, CH_UP: 427, CH_DOWN: 428, STOP: 413 };
    var ROWS = 12;
    var mode = 'cats';          // cats | chans | play
    var cat = 0, chan = 0, catTop = 0, chanTop = 0, playing = -1;
    var root = null, video = null, info = null;
    var infoTimer = null, failTimer = null, failCount = 0;
    var C = [];

    function el(id) { return document.getElementById(id); }

    var CSS = '#live{position:fixed;left:0;top:0;width:1920px;height:1080px;background:#06070b;color:#e8eaf0;z-index:100;font-family:Arial,Helvetica,sans-serif}' +
        '#live .col{position:absolute;top:60px}#live .head{font-size:30px;color:#8a8f9c;height:50px}' +
        '#live .item{height:64px;line-height:64px;margin-bottom:6px;padding:0 24px;font-size:32px;background:#12151d;border-radius:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
        '#live .item.sel{background:#1d2230}#live .item.focus{background:#e5a00d;color:#111}' +
        '#live video{position:absolute;left:0;top:0;width:1920px;height:1080px;background:#000;display:none}' +
        '#live #info{position:absolute;left:60px;bottom:60px;font-size:40px;background:rgba(0,0,0,0.7);padding:14px 28px;border-radius:10px;display:none}' +
        '#live #msg{position:absolute;left:60px;bottom:20px;font-size:24px;color:#8a8f9c}';

    function build() {
        var st = document.createElement('style');
        st.innerHTML = CSS;
        document.head.appendChild(st);
        root = document.createElement('div');
        root.id = 'live';
        root.innerHTML = '<div class="col" style="left:60px;width:460px"><div class="head">Live TV</div><div id="catlist"></div></div>' +
            '<div class="col" style="left:560px;width:1300px"><div class="head" id="chead"></div><div id="chanlist"></div></div>' +
            '<video id="player"></video><div id="info"></div>' +
            '<div id="msg">OK = open, Back = back. While watching: Up/Down = other channel.</div>';
        document.body.appendChild(root);
        video = el('player');
        info = el('info');
        video.addEventListener('playing', function () {
            clearTimeout(failTimer);
            showInfo(C[cat].channels[playing][0], false);
        });
        video.addEventListener('error', function () {
            if (mode === 'play') { showInfo(C[cat].channels[playing][0] + ' - not working. Press Up/Down for another channel.', true); }
        });
    }

    function drawCats() {
        var h = '';
        var end = Math.min(C.length, catTop + ROWS);
        for (var i = catTop; i < end; i++) {
            var cls = 'item' + (i === cat ? (mode === 'cats' ? ' focus' : ' sel') : '');
            h += '<div class="' + cls + '">' + C[i].title + ' (' + C[i].channels.length + ')</div>';
        }
        el('catlist').innerHTML = h;
    }

    function drawChans() {
        if (!C.length) { return; }
        var list = C[cat].channels;
        el('chead').innerHTML = C[cat].title;
        var h = '';
        var end = Math.min(list.length, chanTop + ROWS);
        for (var i = chanTop; i < end; i++) {
            h += '<div class="item' + (mode === 'chans' && i === chan ? ' focus' : '') + '">' + list[i][0] + '</div>';
        }
        el('chanlist').innerHTML = h;
    }

    function redraw() { drawCats(); drawChans(); }

    function showInfo(text, keep) {
        info.innerHTML = text;
        info.style.display = 'block';
        clearTimeout(infoTimer);
        if (!keep) { infoTimer = setTimeout(function () { info.style.display = 'none'; }, 4000); }
    }

    function play(i) {
        var list = C[cat].channels;
        if (i < 0) { i = list.length - 1; }
        if (i >= list.length) { i = 0; }
        chan = i;
        playing = i;
        mode = 'play';
        video.style.display = 'block';
        showInfo(list[i][0] + ' (loading...)', true);
        clearTimeout(failTimer);
        failTimer = setTimeout(function () {
            if (mode === 'play' && video.readyState < 3) { showInfo(list[i][0] + ' - not working. Press Up/Down for another channel.', true); }
        }, 15000);
        video.src = list[i][1];
        video.load();
        var p = video.play();
        if (p && p.catch) { p.catch(function () {}); }
    }

    function stop() {
        clearTimeout(failTimer);
        try { video.pause(); } catch (e) {}
        video.removeAttribute('src');
        video.load();
        video.style.display = 'none';
        info.style.display = 'none';
        mode = 'chans';
        if (chan < chanTop) { chanTop = chan; }
        if (chan >= chanTop + ROWS) { chanTop = chan - ROWS + 1; }
        redraw();
    }

    function move(delta) {
        if (mode === 'cats') {
            cat = Math.max(0, Math.min(C.length - 1, cat + delta));
            if (cat < catTop) { catTop = cat; }
            if (cat >= catTop + ROWS) { catTop = cat - ROWS + 1; }
            chan = 0; chanTop = 0;
        } else if (mode === 'chans') {
            var n = C[cat].channels.length;
            chan = Math.max(0, Math.min(n - 1, chan + delta));
            if (chan < chanTop) { chanTop = chan; }
            if (chan >= chanTop + ROWS) { chanTop = chan - ROWS + 1; }
        }
        redraw();
    }

    function close() {
        window.removeEventListener('keydown', onKey, true);
        if (root && root.parentNode) { root.parentNode.removeChild(root); }
        root = null;
    }

    function onKey(e) {
        e.stopPropagation();
        var k = e.keyCode;
        if (mode === 'play') {
            if (k === KEY.UP || k === KEY.CH_UP) { play(playing - 1); }
            else if (k === KEY.DOWN || k === KEY.CH_DOWN) { play(playing + 1); }
            else if (k === KEY.ENTER) { showInfo(C[cat].channels[playing][0], false); }
            else if (k === KEY.BACK || k === 461 || k === KEY.BACKSPACE || k === KEY.STOP) { stop(); }
            else { return; }
            e.preventDefault();
            return;
        }
        if (k === KEY.UP) { move(-1); }
        else if (k === KEY.DOWN) { move(1); }
        else if (k === KEY.RIGHT && mode === 'cats') { mode = 'chans'; redraw(); }
        else if (k === KEY.LEFT && mode === 'chans') { mode = 'cats'; redraw(); }
        else if (k === KEY.ENTER) {
            if (mode === 'cats') { mode = 'chans'; redraw(); } else { play(chan); }
        }
        else if (k === KEY.BACK || k === 461 || k === KEY.BACKSPACE) {
            if (mode === 'chans') { mode = 'cats'; redraw(); }
            else { close(); }
        }
        else { return; }
        e.preventDefault();
    }

    // Called by the launcher once channels.js is loaded.
    window.openLiveTV = function () {
        C = window.LIVE_CATEGORIES || [];
        mode = 'cats'; cat = 0; chan = 0; catTop = 0; chanTop = 0; playing = -1;
        build();
        window.addEventListener('keydown', onKey, true);
        if (!C.length) { el('catlist').innerHTML = '<div class="item">Channel list failed to load</div>'; }
        else { redraw(); }
    };
})();
