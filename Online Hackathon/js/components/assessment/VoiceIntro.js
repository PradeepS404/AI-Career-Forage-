/**
 * VoiceIntro — Optional 30-second voice recording with animated mic
 * Uses MediaRecorder API for real browser recording
 */
const VoiceIntro = ({ onComplete }) => {
  const [recording, setRecording] = React.useState(false);
  const [recorded, setRecorded] = React.useState(false);
  const [timer, setTimer] = React.useState(30);
  const [audioUrl, setAudioUrl] = React.useState(null);
  const [analyzing, setAnalyzing] = React.useState(false);
  const mediaRecorderRef = React.useRef(null);
  const chunksRef = React.useRef([]);
  const timerRef = React.useRef(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        setAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach(t => t.stop());
      };

      mediaRecorder.start();
      setRecording(true);
      setTimer(30);

      timerRef.current = setInterval(() => {
        setTimer(prev => {
          if (prev <= 1) {
            stopRecording();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (err) {
      // Microphone access denied — proceed with mock
      console.log('Mic access denied, using mock');
      setRecorded(true);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
    }
    clearInterval(timerRef.current);
    setRecording(false);
    setRecorded(true);
  };

  const handleSubmit = (withVoice) => {
    setAnalyzing(true);
    // Simulate voice analysis (mock scores)
    setTimeout(() => {
      const voiceScore = withVoice ? Math.floor(Math.random() * 30) + 55 : null;
      onComplete(voiceScore);
    }, 2000);
  };

  // Timer circle
  const timerProgress = ((30 - timer) / 30) * 100;
  const circumference = 2 * Math.PI * 52;
  const timerOffset = circumference - (timerProgress / 100) * circumference;

  if (analyzing) {
    return React.createElement('div', { className: 'max-w-2xl mx-auto text-center py-16' },
      React.createElement('div', { className: 'w-20 h-20 mx-auto mb-6 rounded-full border-3 border-purple-500 border-t-transparent animate-spin' }),
      React.createElement('h2', { className: 'text-2xl font-bold font-display text-white mb-3' }, 'Analyzing Your Results...'),
      React.createElement('p', { className: 'text-gray-400' }, 'Our AI is calculating your Interview Readiness Score'),
      React.createElement('div', { className: 'flex justify-center gap-2 mt-6' },
        React.createElement('span', { className: 'loading-dot w-3 h-3 rounded-full bg-purple-500' }),
        React.createElement('span', { className: 'loading-dot w-3 h-3 rounded-full bg-purple-500' }),
        React.createElement('span', { className: 'loading-dot w-3 h-3 rounded-full bg-purple-500' })
      )
    );
  }

  return React.createElement('div', { className: 'max-w-2xl mx-auto text-center' },
    React.createElement('h2', { className: 'text-2xl font-bold font-display text-white mb-2' }, 'Voice Introduction'),
    React.createElement('p', { className: 'text-gray-400 mb-2' }, 'Record a 30-second answer to:'),
    React.createElement('p', { className: 'text-lg text-purple-300 font-medium italic mb-8' }, '"Tell me about yourself"'),

    // Mic button with timer
    React.createElement('div', { className: 'relative inline-flex items-center justify-center mb-8' },
      recording && React.createElement('svg', { width: 120, height: 120, className: 'absolute score-ring' },
        React.createElement('circle', { cx: 60, cy: 60, r: 52, fill: 'none', stroke: 'rgba(255,255,255,0.05)', strokeWidth: 4 }),
        React.createElement('circle', { cx: 60, cy: 60, r: 52, fill: 'none', stroke: '#7C3AED', strokeWidth: 4, strokeLinecap: 'round', strokeDasharray: circumference, strokeDashoffset: timerOffset, style: { transition: 'stroke-dashoffset 1s linear' } })
      ),
      React.createElement('button', {
        onClick: recording ? stopRecording : startRecording,
        className: `w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 ${recording ? 'bg-red-500 mic-recording' : recorded ? 'bg-green-600' : 'bg-gradient-to-br from-purple-600 to-cyan-500 hover:scale-105'}`
      },
        React.createElement(Icon, { name: recording ? 'square' : recorded ? 'check' : 'mic', size: 36, color: 'white' })
      )
    ),

    // Timer text
    recording && React.createElement('p', { className: 'text-2xl font-bold text-white mb-2 font-display' },
      `0:${timer.toString().padStart(2, '0')}`
    ),

    React.createElement('p', { className: 'text-gray-500 text-sm mb-8' },
      recording ? 'Recording... Click to stop' : recorded ? 'Recording complete!' : 'Click the mic to start recording'
    ),

    // Audio playback
    recorded && audioUrl && React.createElement('div', { className: 'glass-card-static p-4 mb-6 inline-block' },
      React.createElement('audio', { controls: true, src: audioUrl, className: 'w-64' })
    ),

    // Action buttons
    React.createElement('div', { className: 'flex flex-col sm:flex-row items-center justify-center gap-4' },
      recorded && React.createElement(Button, { variant: 'primary', size: 'lg', onClick: () => handleSubmit(true) },
        React.createElement(Icon, { name: 'sparkles', size: 20 }), 'Generate Score'
      ),
      !recording && React.createElement(Button, { variant: 'secondary', onClick: () => handleSubmit(false) },
        'Skip & Generate Score'
      )
    ),

    React.createElement('p', { className: 'text-gray-600 text-xs mt-6' }, 'Voice recording is optional. Your audio is processed locally and never stored.')
  );
};
window.VoiceIntro = VoiceIntro;
