function pickVoice(prefer='en-GB'){
  const voices = speechSynthesis.getVoices();
  if(!voices || !voices.length) return null;
  const exact = voices.find(v => (v.lang||'').toLowerCase() === prefer.toLowerCase());
  if(exact) return exact;
  const english = voices.find(v => (v.lang||'').toLowerCase().startsWith('en'));
  return english || voices[0];
}

function speakEN(text, opts={}){
  if(!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)){
    alert("Audio not supported on this browser.");
    return;
  }
  // Stop any ongoing speech
  window.speechSynthesis.cancel();

  const u = new SpeechSynthesisUtterance(text);
  u.lang = opts.lang || 'en-GB';
  u.rate = typeof opts.rate === 'number' ? opts.rate : 0.92;
  u.pitch = typeof opts.pitch === 'number' ? opts.pitch : 1.0;

  const voice = pickVoice(u.lang);
  if(voice) u.voice = voice;

  window.speechSynthesis.speak(u);
}

function shuffle(arr){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}

function clamp(n, min, max){ return Math.max(min, Math.min(max, n)); }
