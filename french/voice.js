/* 정적 호스팅(GitHub Pages)용 발음 재생기.
   - audio/map.json 에 문장별 mp3 가 있으면 그 파일을 재생한다(구글 TTS로 미리 받아 둔 발음).
   - 없으면 기기 음성 합성(speechSynthesis)으로 읽는다.
   기존 앱이 <audio>를 다루는 방식(src 지정 → play() → ended)을 그대로 흉내 낸다. */
(function () {
  var MAP = null, mapLoading = null;

  function loadMap() {
    if (MAP) return Promise.resolve(MAP);
    if (!mapLoading) {
      mapLoading = fetch('audio/map.json', { cache: 'force-cache' })
        .then(function (r) { return r.ok ? r.json() : {}; })
        .then(function (j) { MAP = j || {}; return MAP; })
        .catch(function () { MAP = {}; return MAP; });
    }
    return mapLoading;
  }

  function createDeviceSpeaker(lang) {
    var self = {};
    var listeners = { ended: [], error: [], play: [], loadedmetadata: [] };
    var el = null;
    var speaking = false;
    var keep = null;

    self.playbackRate = 1;
    self.defaultPlaybackRate = 1;
    self.volume = 1;
    self.preload = 'auto';
    self.style = {};
    self._text = '';

    Object.defineProperty(self, 'paused', { get: function () { return !speaking; } });
    Object.defineProperty(self, 'src', {
      get: function () { return self._url || ''; },
      set: function (url) {
        self._url = String(url || '');
        self._text = '';
        var m = /[?&]text=([^&]*)/.exec(self._url);
        if (m) { try { self._text = decodeURIComponent(m[1].replace(/\+/g, ' ')); } catch (e) {} }
      }
    });

    function fire(type, ev) {
      var fn = self['on' + type];
      var arr = listeners[type] || [];
      for (var i = 0; i < arr.length; i++) { try { arr[i].call(self, ev || { type: type }); } catch (e) {} }
      if (typeof fn === 'function') { try { fn.call(self, ev || { type: type }); } catch (e) {} }
    }

    function clearKeep() { if (keep) { clearInterval(keep); keep = null; } }

    function stopAll() {
      clearKeep();
      if (el) { try { el.pause(); } catch (e) {} try { el.currentTime = 0; } catch (e) {} }
      try { window.speechSynthesis.cancel(); } catch (e) {}
      speaking = false;
    }

    self.setAttribute = function () {};
    self.removeAttribute = function (name) {
      if (name === 'src') { self._url = ''; self._text = ''; }
    };
    self.addEventListener = function (type, fn) {
      (listeners[type] = listeners[type] || []).push(fn);
    };
    self.load = function () { setTimeout(function () { fire('loadedmetadata'); }, 0); };
    self.pause = stopAll;

    function playFile(src) {
      return new Promise(function (resolve, reject) {
        if (!el) { el = new Audio(); el.preload = 'auto'; }
        var settled = false;
        el.onended = function () { speaking = false; clearKeep(); fire('ended'); };
        el.onerror = function () {
          speaking = false;
          if (!settled) { settled = true; reject(new Error('audio-error')); }
          else { fire('error'); }
        };
        try { el.pause(); } catch (e) {}
        el.src = src;
        try {
          el.defaultPlaybackRate = self.playbackRate;
          el.playbackRate = self.playbackRate;
          if ('preservesPitch' in el) el.preservesPitch = true;
        } catch (e) {}
        speaking = true;
        fire('play');
        var p = el.play();
        if (p && p.then) {
          p.then(function () { if (!settled) { settled = true; resolve(); } })
            .catch(function (e) { if (!settled) { settled = true; speaking = false; reject(e); } });
        } else {
          setTimeout(function () { if (!settled) { settled = true; resolve(); } }, 0);
        }
      });
    }

    function speakDevice(text) {
      if (!('speechSynthesis' in window) || !window.SpeechSynthesisUtterance) {
        return Promise.reject(new Error('no-tts'));
      }
      if (el) { try { el.pause(); } catch (e) {} }
      try { window.speechSynthesis.cancel(); } catch (e) {}
      var u = new SpeechSynthesisUtterance(text);
      u.lang = lang;
      var rate = Number(self.playbackRate) || 1;
      u.rate = Math.max(0.5, Math.min(1.5, rate));
      u.onend = function () { clearKeep(); speaking = false; fire('ended'); };
      u.onerror = function (ev) {
        clearKeep();
        speaking = false;
        var why = ev && ev.error;
        if (why === 'interrupted' || why === 'canceled') fire('ended');
        else fire('error');
      };
      speaking = true;
      fire('play');
      try { window.speechSynthesis.speak(u); } catch (e) {
        speaking = false;
        return Promise.reject(e);
      }
      // Chrome 은 긴 문장을 15초쯤에서 스스로 멈추는 경우가 있어 살짝 깨운다.
      keep = setInterval(function () {
        try {
          if (window.speechSynthesis.speaking) { window.speechSynthesis.pause(); window.speechSynthesis.resume(); }
        } catch (e) {}
      }, 9000);
      return Promise.resolve();
    }

    self.play = function () {
      var text = self._text;
      if (!text) return Promise.reject(new Error('no-text'));
      stopAll();
      return loadMap().then(function (map) {
        var file = map[text];
        if (!file) return speakDevice(text);
        return playFile('audio/' + file).catch(function () { return speakDevice(text); });
      });
    };

    self.dispatchEvent = function () { return true; };
    return self;
  }

  window.createDeviceSpeaker = createDeviceSpeaker;
})();
