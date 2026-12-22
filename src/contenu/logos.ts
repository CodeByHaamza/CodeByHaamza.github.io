// Les logos des technos, dans public/img/logos (Devicon et Simple Icons,
// voir LICENCES.txt a cote). Une techno se reconnait au debut de son nom :
// « Next.js 16 » et « Next.js » donnent le meme logo.

const LOGOS: [debut: string, fichier: string][] = [
  ["typescript", "typescript.svg"], ["javascript", "javascript.svg"],
  ["python", "python.svg"], ["java", "java.svg"], ["php 8", "php.svg"],
  ["phpunit", "phpunit.svg"], ["php", "php.svg"], ["sqlite", "sqlite.svg"],
  ["sql", "sql.svg"], ["c11", "c.svg"], ["rust", "rust.svg"],
  ["html", "html5.svg"], ["css", "css3.svg"], ["bash", "bash.svg"],
  ["react", "react.svg"], ["next.js", "nextjs.svg"], ["nestjs", "nestjs.svg"],
  ["typeorm", "typeorm.svg"], ["spring boot", "spring.svg"], ["laravel", "laravel.svg"],
  ["nuxt", "nuxt.svg"], ["vitest", "vitest.svg"], ["vite", "vite.svg"],
  ["node.js", "nodejs.svg"], ["express", "express.svg"], ["three.js", "threejs.svg"], ["blender", "blender.svg"], ["tailwind", "tailwindcss.svg"],
  ["capacitor", "capacitor.svg"], ["pwa", "pwa.svg"], ["jwt", "jwt.svg"],
  ["postgresql", "postgresql.svg"], ["mysql", "mysql.svg"], ["mariadb", "mariadb.svg"],
  ["redis", "redis.svg"], ["pandas", "pandas.svg"], ["numpy", "numpy.svg"],
  ["docker", "docker.svg"], ["kubernetes", "kubernetes.svg"], ["gitlab", "gitlab.svg"],
  ["github actions", "githubactions.svg"], ["linux", "linux.webp"], ["ubuntu", "ubuntu.svg"],
  ["apache", "apache.svg"], ["grafana", "grafana.svg"], ["prometheus", "prometheus.svg"],
  ["playwright", "playwright.svg"], ["pytest", "pytest.svg"], ["tdd", "test.svg"],
  ["scrum", "jira.svg"], ["mediapipe", "mediapipe.svg"], ["onnx", "onnx.svg"],
  ["pygame", "pygame.svg"], ["esp32", "espressif.svg"], ["nfc", "nfc.svg"],
  ["mqtt", "mqtt.svg"], ["discord", "discord.svg"], ["deezer", "deezer.svg"],
  ["rom hacking", "cartouche.svg"], ["psp", "cartouche.svg"], ["3ds", "cartouche.svg"],
  ["make", "make.svg"], ["grub", "make.svg"], ["ncurses", "terminal.svg"], ["cli", "terminal.svg"],
];

/** Le fichier du logo, ou rien si la techno n'en a pas. */
export function logoDe(nom: string): string | undefined {
  const n = nom.toLowerCase();
  if (n === "c") return "c.svg";
  return LOGOS.find(([debut]) => n.startsWith(debut))?.[1];
}
