import fs from 'fs';
import path from 'path';

const source = fs.readFileSync(path.join(__dirname, 'HeroVideoSlider.jsx'), 'utf8');

describe('hero video sound controls', () => {
  test('slide 1 plays the square hero video with audio available on unmute', () => {
    expect(source).toContain("src: '/about-video-square.mp4'");
    expect(source).toContain('muted={muted}');
    expect(source).toContain('const [muted, setMuted] = useState(false);');
    expect(source).toContain('video.muted = nextMuted;');
    expect(source).toContain('if (!nextMuted) video.volume = 1;');
  });

  test('the compact sound toggle stays tappable while the video is playing', () => {
    expect(source).toContain('data-testid="hero-video-sound"');
    expect(source).toContain('onPointerMove={isActive ? revealChrome : undefined}');
    expect(source).toContain('onPointerDown={isActive ? revealChrome : undefined}');
    expect(source).toContain('z-30 h-9 w-9');

    const soundButtonIndex = source.indexOf('data-testid="hero-video-sound"');
    const fadingChromeIndex = source.indexOf("pointer-events-none opacity-0");
    expect(soundButtonIndex).toBeGreaterThan(fadingChromeIndex);
    expect(source.slice(fadingChromeIndex, soundButtonIndex)).not.toContain('hero-video-sound');
  });
});
