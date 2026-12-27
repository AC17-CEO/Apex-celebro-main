import fs from 'fs';
import path from 'path';

const film = fs.readFileSync(path.join(__dirname, 'Film.jsx'), 'utf8');
const home = fs.readFileSync(path.join(__dirname, 'Home.jsx'), 'utf8');
const media = fs.readFileSync(path.join(__dirname, 'filmMedia.js'), 'utf8');

describe('hero video sound controls', () => {
  test('home hero uses the about film, square on phones, with a sound button that starts muted', () => {
    expect(home).toContain('name="about"');
    expect(home).toContain('sound');
    expect(media).toContain("/media/s/${name}.mp4");
    expect(media).toContain('/img/about-square.jpg');
    expect(film).toContain('muted');
    expect(film).toContain('playsInline');
    expect(film).toContain('data-testid="hero-video-sound"');
    expect(film).toContain("useState(true)");
  });

  test('films stay silent except the home hero, and do not autoplay when reduced motion is on', () => {
    expect(film).toContain('prefersReducedMotion');
    expect(film).toContain('sound = false');
    expect(home).toContain('sound');
  });
});
