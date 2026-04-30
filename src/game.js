(() => {
  "use strict";

  const FALLBACK_LEVELS = {"levels":[{"id":"riverbank","name":"Brett 1: Elvebredden","subtitle":"Første jakt etter vårflommen","story":"Røyken fra leiren ligger lavt over lyngen. Barna venter på kjøtt, og jegeren følger ferske spor langs elvebredden.","width":2700,"height":720,"ambient":"river","start":{"x":90,"y":386},"objective":{"meat":6,"hides":1,"text":"Samle minst 6 kjøtt og 1 skinn. Gå tilbake til leirbålet."},"exit":{"x":2520,"y":418,"w":120,"h":80,"label":"Leirbål"},"platforms":[{"x":0,"y":481,"w":430,"h":95,"type":"earth"},{"x":470,"y":501,"w":360,"h":90,"type":"earth"},{"x":880,"y":476,"w":390,"h":100,"type":"earth"},{"x":1320,"y":504,"w":340,"h":90,"type":"earth"},{"x":1710,"y":478,"w":360,"h":100,"type":"earth"},{"x":2130,"y":496,"w":570,"h":100,"type":"earth"},{"x":305,"y":374,"w":170,"h":24,"type":"stone"},{"x":690,"y":392,"w":190,"h":24,"type":"stone"},{"x":1070,"y":354,"w":160,"h":24,"type":"stone"},{"x":1500,"y":402,"w":220,"h":24,"type":"stone"},{"x":1950,"y":372,"w":190,"h":24,"type":"stone"},{"x":130,"y":440,"w":80,"h":18,"type":"stone"},{"x":530,"y":445,"w":90,"h":18,"type":"stone"},{"x":930,"y":432,"w":80,"h":18,"type":"stone"},{"x":1780,"y":432,"w":90,"h":18,"type":"stone"}],"hazards":[{"x":425,"y":531,"w":45,"h":80,"type":"river"},{"x":830,"y":526,"w":50,"h":90,"type":"river"},{"x":1270,"y":521,"w":48,"h":90,"type":"river"},{"x":1665,"y":516,"w":44,"h":95,"type":"river"},{"x":2075,"y":521,"w":54,"h":90,"type":"river"}],"animals":[{"type":"hare","x":520,"y":456,"patrol":[480,760]},{"type":"reindeer","x":1020,"y":431,"patrol":[930,1240]},{"type":"hare","x":1450,"y":461,"patrol":[1350,1610]},{"type":"boar","x":1820,"y":434,"patrol":[1725,2050]},{"type":"reindeer","x":2260,"y":451,"patrol":[2160,2450]}],"pickups":[{"kind":"herb","x":735,"y":357},{"kind":"flint","x":1125,"y":320},{"kind":"herb","x":2025,"y":337}]},{"id":"ravine","name":"Brett 2: Ravinedalen","subtitle":"Hjorten med de brede gevirmålene","story":"Nede i ravinen står vinden stille. Dyrene hører alt. Én feil bevegelse kan sende hele flokken i panikk.","width":3300,"height":760,"ambient":"ravine","start":{"x":70,"y":358},"objective":{"meat":9,"hides":2,"trophy":1,"text":"Fell storhjorten, samle 9 kjøtt og 2 skinn, og nå bålplassen."},"exit":{"x":3130,"y":390,"w":130,"h":90,"label":"Bålplass"},"platforms":[{"x":0,"y":453,"w":350,"h":95,"type":"earth"},{"x":400,"y":483,"w":310,"h":85,"type":"earth"},{"x":760,"y":448,"w":330,"h":100,"type":"earth"},{"x":1135,"y":480,"w":350,"h":90,"type":"earth"},{"x":1535,"y":443,"w":340,"h":100,"type":"earth"},{"x":1930,"y":473,"w":360,"h":90,"type":"earth"},{"x":2335,"y":448,"w":350,"h":100,"type":"earth"},{"x":2735,"y":473,"w":565,"h":90,"type":"earth"},{"x":250,"y":360,"w":185,"h":24,"type":"stone"},{"x":615,"y":330,"w":190,"h":24,"type":"stone"},{"x":975,"y":350,"w":170,"h":24,"type":"stone"},{"x":1345,"y":325,"w":185,"h":24,"type":"stone"},{"x":1760,"y":345,"w":190,"h":24,"type":"stone"},{"x":2140,"y":325,"w":175,"h":24,"type":"stone"},{"x":2570,"y":350,"w":185,"h":24,"type":"stone"},{"x":170,"y":420,"w":85,"h":18,"type":"stone"},{"x":515,"y":418,"w":90,"h":18,"type":"stone"},{"x":875,"y":410,"w":90,"h":18,"type":"stone"},{"x":1595,"y":412,"w":95,"h":18,"type":"stone"},{"x":2430,"y":410,"w":92,"h":18,"type":"stone"}],"hazards":[{"x":350,"y":518,"w":50,"h":90,"type":"ravine"},{"x":710,"y":513,"w":50,"h":90,"type":"ravine"},{"x":1090,"y":498,"w":45,"h":100,"type":"ravine"},{"x":1485,"y":513,"w":50,"h":90,"type":"ravine"},{"x":1875,"y":493,"w":55,"h":100,"type":"ravine"},{"x":2290,"y":513,"w":45,"h":90,"type":"ravine"},{"x":2685,"y":498,"w":50,"h":100,"type":"ravine"}],"animals":[{"type":"wolf","x":520,"y":438,"patrol":[430,690]},{"type":"reindeer","x":900,"y":403,"patrol":[780,1070]},{"type":"boar","x":1260,"y":434,"patrol":[1160,1460]},{"type":"reindeer","x":1680,"y":398,"patrol":[1550,1830]},{"type":"wolf","x":2070,"y":428,"patrol":[1940,2250]},{"type":"stag","x":2485,"y":390,"patrol":[2370,2670]},{"type":"boar","x":2920,"y":428,"patrol":[2760,3090]}],"pickups":[{"kind":"herb","x":305,"y":326},{"kind":"flint","x":1385,"y":290},{"kind":"herb","x":2175,"y":290},{"kind":"charm","x":2620,"y":316}]}]};

  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  const startPanel = document.getElementById("start-panel");
  const startButton = document.getElementById("start-button");
  const howButton = document.getElementById("how-button");
  const howTo = document.getElementById("how-to");
  const music = document.getElementById("music");

  ctx.imageSmoothingEnabled = false;

  const WIDTH = canvas.width;
  const HEIGHT = canvas.height;
  const GRAVITY = 1800;
  const FRICTION = 0.84;
  const TILE = 16;

  const animalStats = {
    hare: {
      label: "hare", w: 30, h: 22, hp: 1, maxSpeed: 145, sense: 150,
      damage: 4, meat: 1, hides: 0, bones: 0, color: "#9b7451", behavior: "flee"
    },
    reindeer: {
      label: "rein", w: 70, h: 46, hp: 3, maxSpeed: 120, sense: 245,
      damage: 14, meat: 3, hides: 1, bones: 1, color: "#8b5f3f", behavior: "skittish"
    },
    boar: {
      label: "villsvin", w: 56, h: 34, hp: 2, maxSpeed: 140, sense: 230,
      damage: 16, meat: 2, hides: 1, bones: 0, color: "#5a4332", behavior: "aggressive"
    },
    wolf: {
      label: "ulv", w: 54, h: 32, hp: 2, maxSpeed: 165, sense: 285,
      damage: 12, meat: 0, hides: 1, bones: 1, color: "#6f746e", behavior: "hunter"
    },
    stag: {
      label: "storhjort", w: 92, h: 62, hp: 6, maxSpeed: 160, sense: 290,
      damage: 22, meat: 5, hides: 2, bones: 2, trophy: 1, color: "#7c4e30", behavior: "boss"
    }
  };

  const pickupStats = {
    herb: { label: "legeurt", color: "#82b15b", value: "heal" },
    flint: { label: "flint", color: "#b2b9aa", value: "stamina" },
    charm: { label: "ravnestein", color: "#d8c06b", value: "score" }
  };

  const keys = new Map();

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function rectsOverlap(a, b) {
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  function center(entity) {
    return { x: entity.x + entity.w / 2, y: entity.y + entity.h / 2 };
  }

  function drawTextBox(text, x, y, maxWidth, options = {}) {
    const lineHeight = options.lineHeight || 22;
    const padding = options.padding || 10;
    const font = options.font || "16px monospace";
    const bg = options.bg || "rgba(12, 14, 11, 0.82)";
    const border = options.border || "#7a653a";
    ctx.font = font;
    const words = text.split(" ");
    const lines = [];
    let line = "";
    for (const word of words) {
      const next = line ? `${line} ${word}` : word;
      if (ctx.measureText(next).width > maxWidth - padding * 2 && line) {
        lines.push(line);
        line = word;
      } else {
        line = next;
      }
    }
    if (line) lines.push(line);
    const height = lines.length * lineHeight + padding * 2;
    ctx.fillStyle = bg;
    ctx.fillRect(x, y, maxWidth, height);
    ctx.strokeStyle = border;
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, maxWidth, height);
    ctx.fillStyle = options.color || "#f4dfaa";
    for (let i = 0; i < lines.length; i++) {
      ctx.fillText(lines[i], x + padding, y + padding + 16 + i * lineHeight);
    }
    return height;
  }

  class SoundBank {
    constructor() {
      this.muted = false;
      this.sounds = {
        spear: "assets/audio/spear.wav",
        hit: "assets/audio/hit.wav",
        pickup: "assets/audio/pickup.wav",
        jump: "assets/audio/jump.wav"
      };
      this.cache = new Map();
    }

    play(name, volume = 0.45) {
      if (this.muted) return;
      const src = this.sounds[name];
      if (!src) return;
      const audio = new Audio(src);
      audio.volume = volume;
      audio.play().catch(() => {});
    }

    setMuted(muted) {
      this.muted = muted;
      music.muted = muted;
    }
  }

  class Game {
    constructor(levels) {
      this.levels = levels;
      this.assets = {
        title: new Image()
      };
      this.assets.title.src = "assets/images/title_scene.png";
      this.sound = new SoundBank();
      this.state = "title";
      this.levelIndex = 0;
      this.lastTime = performance.now();
      this.camera = { x: 0, y: 0 };
      this.shake = 0;
      this.storyTimer = 0;
      this.messageTimer = 0;
      this.message = "";
      this.global = {
        score: 0,
        meat: 0,
        hides: 0,
        bones: 0,
        herbs: 0,
        trophy: 0,
        totalMeat: 0,
        totalHides: 0,
        totalBones: 0,
        totalHerbs: 0,
        totalTrophy: 0,
        time: 0,
        hunts: 0,
        animals: 0,
        damageTaken: 0
      };
      this.upgrades = { jump: 0, vitality: 0, spear: 0 };
      this.completedLevelSummary = null;
      this.best = Number(localStorage.getItem("stammen_best_score") || 0);
      this.particles = [];
      this.projectiles = [];
      this.decor = [];
      this.loadLevel(0);
      requestAnimationFrame((time) => this.loop(time));
    }

    start() {
      this.global = {
        score: 0, meat: 0, hides: 0, bones: 0, herbs: 0, trophy: 0,
        totalMeat: 0, totalHides: 0, totalBones: 0, totalHerbs: 0, totalTrophy: 0,
        time: 0, hunts: 0, animals: 0, damageTaken: 0
      };
      this.upgrades = { jump: 0, vitality: 0, spear: 0 };
      this.completedLevelSummary = null;
      this.levelIndex = 0;
      this.loadLevel(0);
      this.state = "playing";
      this.message = "Stammen sender deg ut før soloppgang. Hent mat, men kom hjem med livet i behold.";
      this.messageTimer = 5;
      this.storyTimer = 6;
      music.volume = 0.34;
      music.play().catch(() => {});
    }

    loadLevel(index) {
      this.levelIndex = index;
      this.level = JSON.parse(JSON.stringify(this.levels[index]));
      this.state = this.state === "title" ? "title" : "playing";
      this.camera = { x: 0, y: 0 };
      this.projectiles = [];
      this.particles = [];
      this.levelGains = { meat: 0, hides: 0, bones: 0, herbs: 0, trophy: 0 };
      this.player = {
        x: this.level.start.x,
        y: this.level.start.y,
        w: 34,
        h: 54,
        vx: 0,
        vy: 0,
        facing: 1,
        onGround: false,
        health: this.getMaxHealth(),
        maxHealth: this.getMaxHealth(),
        stamina: this.getMaxStamina(),
        maxStamina: this.getMaxStamina(),
        jumpsLeft: this.getExtraJumps(),
        invuln: 0,
        attackCooldown: 0,
        throwCooldown: 0,
        attackTimer: 0,
        crouch: false,
        noise: 0,
        lastSafe: { x: this.level.start.x, y: this.level.start.y }
      };
      this.animals = this.level.animals.map((a, i) => {
        const s = animalStats[a.type];
        return {
          id: `${a.type}_${i}`,
          type: a.type,
          label: s.label,
          x: a.x,
          y: a.y - s.h,
          w: s.w,
          h: s.h,
          vx: 0,
          vy: 0,
          hp: s.hp,
          maxHp: s.hp,
          facing: Math.random() > 0.5 ? 1 : -1,
          onGround: false,
          patrol: a.patrol,
          state: "calm",
          alert: 0,
          hurtTimer: 0,
          attackCooldown: 0,
          dead: false
        };
      });
      this.pickups = this.level.pickups.map((p, i) => ({
        id: `pickup_${i}`,
        kind: p.kind,
        x: p.x,
        y: p.y,
        w: 24,
        h: 24,
        taken: false,
        bob: Math.random() * 10
      }));
      this.decor = this.makeDecor();
      this.log(`${this.level.name} — ${this.level.story}`);
    }

    getJumpPower() {
      return 720 + this.upgrades.jump * 90;
    }

    getExtraJumps() {
      return 1;
    }

    getMaxHealth() {
      return 100 + this.upgrades.vitality * 20;
    }

    getMaxStamina() {
      return 100 + this.upgrades.vitality * 18;
    }

    getMeleeDamage() {
      return 1 + this.upgrades.spear;
    }

    getThrowDamage() {
      return 2 + this.upgrades.spear;
    }

    getUpgradeCost(key) {
      return upgradeDefs[key].cost(this.upgrades[key]);
    }

    canAfford(cost) {
      return (!cost.meat || this.global.meat >= cost.meat)
        && (!cost.hides || this.global.hides >= cost.hides)
        && (!cost.bones || this.global.bones >= cost.bones)
        && (!cost.herbs || this.global.herbs >= cost.herbs);
    }

    spendResources(cost) {
      this.global.meat -= cost.meat || 0;
      this.global.hides -= cost.hides || 0;
      this.global.bones -= cost.bones || 0;
      this.global.herbs -= cost.herbs || 0;
    }

    formatCost(cost) {
      const parts = [];
      if (cost.meat) parts.push(`${cost.meat} kjøtt`);
      if (cost.hides) parts.push(`${cost.hides} skinn`);
      if (cost.bones) parts.push(`${cost.bones} bein`);
      if (cost.herbs) parts.push(`${cost.herbs} urter`);
      return parts.join(", ");
    }

    purchaseUpgrade(key) {
      const def = upgradeDefs[key];
      if (!def) return;
      if (this.upgrades[key] >= def.max) {
        this.log(`${def.label} er allerede fullt utviklet.`);
        return;
      }
      const cost = this.getUpgradeCost(key);
      if (!this.canAfford(cost)) {
        this.log(`Du mangler ressurser til ${def.label.toLowerCase()}: ${this.formatCost(cost)}.`);
        return;
      }
      this.spendResources(cost);
      this.upgrades[key] += 1;
      if (this.player) {
        this.player.maxHealth = this.getMaxHealth();
        this.player.maxStamina = this.getMaxStamina();
        this.player.health = Math.min(this.player.maxHealth, this.player.health + 18);
        this.player.stamina = this.player.maxStamina;
        this.player.jumpsLeft = this.getExtraJumps();
      }
      this.log(`Ved bålet forbedrer stammen utstyret ditt. ${def.label} er oppgradert.`);
    }

    openCamp() {
      this.state = "camp";
      this.log("Du er tilbake i leiren. Bruk ressursene på oppgraderinger før neste jakt.");
    }

    makeDecor() {
      const decor = [];
      for (let x = 0; x < this.level.width; x += 70) {
        if (Math.random() < 0.6) {
          decor.push({ type: "grass", x: x + rand(0, 40), y: this.groundYAt(x) - rand(2, 8), s: rand(0.7, 1.6) });
        }
        if (Math.random() < 0.25) {
          decor.push({ type: "tree", x: x + rand(0, 70), y: this.groundYAt(x), s: rand(0.8, 1.5) });
        }
        if (Math.random() < 0.16) {
          decor.push({ type: "stone", x: x + rand(0, 65), y: this.groundYAt(x) - 6, s: rand(0.6, 1.2) });
        }
      }
      return decor;
    }

    groundYAt(x) {
      let y = this.level.height;
      for (const p of this.level.platforms) {
        if (x >= p.x && x <= p.x + p.w) y = Math.min(y, p.y);
      }
      return y === this.level.height ? 560 : y;
    }

    loop(time) {
      const dt = clamp((time - this.lastTime) / 1000, 0, 0.033);
      this.lastTime = time;
      this.handleMetaInput();
      if (this.state === "playing") {
        this.update(dt);
      }
      this.draw();
      requestAnimationFrame((t) => this.loop(t));
    }

    handleMetaInput() {
      if (this.state === "playing" || this.state === "paused") {
        if (this.consumeKey("KeyP")) {
          if (this.state === "playing") this.state = "paused";
          else if (this.state === "paused") this.state = "playing";
        }
      }
      if (this.consumeKey("KeyM")) {
        this.sound.setMuted(!this.sound.muted);
        this.log(this.sound.muted ? "Lyden er dempet." : "Trommene høres igjen.");
      }
      if (this.state === "camp") {
        if (this.consumeKey("Digit1")) this.purchaseUpgrade("jump");
        if (this.consumeKey("Digit2")) this.purchaseUpgrade("vitality");
        if (this.consumeKey("Digit3")) this.purchaseUpgrade("spear");
      }
      if (this.consumeKey("Enter")) {
        if (this.state === "levelComplete") {
          if (this.levelIndex + 1 >= this.levels.length) this.victory();
          else this.openCamp();
        } else if (this.state === "camp") {
          this.nextLevel();
        } else if (this.state === "gameOver") this.restartLevel();
        else if (this.state === "victory") this.start();
      }
    }

    consumeKey(code) {
      const item = keys.get(code);
      if (item && item.pressed && !item.consumed) {
        item.consumed = true;
        return true;
      }
      return false;
    }

    keyDown(code) {
      return !!(keys.get(code) && keys.get(code).pressed);
    }

    update(dt) {
      this.global.time += dt;
      this.storyTimer = Math.max(0, this.storyTimer - dt);
      this.messageTimer = Math.max(0, this.messageTimer - dt);
      this.shake = Math.max(0, this.shake - dt * 18);

      this.updatePlayer(dt);
      this.updateProjectiles(dt);
      this.updateAnimals(dt);
      this.updatePickups(dt);
      this.updateParticles(dt);
      this.checkExit();
      this.updateCamera(dt);
    }

    updatePlayer(dt) {
      const p = this.player;
      const left = this.keyDown("ArrowLeft") || this.keyDown("KeyA");
      const right = this.keyDown("ArrowRight") || this.keyDown("KeyD");
      const sneak = this.keyDown("ShiftLeft") || this.keyDown("ShiftRight");
      p.crouch = sneak && p.onGround;
      const maxSpeed = sneak ? 105 : 205;
      const acceleration = sneak ? 620 : 1050;
      if (left) {
        p.vx -= acceleration * dt;
        p.facing = -1;
      }
      if (right) {
        p.vx += acceleration * dt;
        p.facing = 1;
      }
      if (!left && !right) p.vx *= FRICTION;
      p.vx = clamp(p.vx, -maxSpeed, maxSpeed);

      const jumpPressed = this.consumeKey("Space") || this.consumeKey("ArrowUp") || this.consumeKey("KeyW");
      if (jumpPressed && p.stamina >= 8) {
        if (p.onGround) {
          p.vy = -this.getJumpPower();
          p.onGround = false;
          p.jumpsLeft = this.getExtraJumps();
          p.stamina -= 8;
          this.sound.play("jump", 0.28);
          this.emitDust(p.x + p.w / 2, p.y + p.h, 8);
        } else if (p.jumpsLeft > 0) {
          p.vy = -this.getJumpPower() * 0.92;
          p.jumpsLeft -= 1;
          p.stamina -= 10;
          this.sound.play("jump", 0.24);
          this.emitSparkles(p.x + p.w / 2, p.y + p.h / 2, 6, "#d6c480");
        }
      }

      if ((this.consumeKey("KeyJ") || this.consumeKey("ControlLeft")) && p.attackCooldown <= 0 && p.stamina >= 12) {
        this.meleeAttack();
      }
      if (this.consumeKey("KeyK") && p.throwCooldown <= 0 && p.stamina >= 22) {
        this.throwSpear();
      }

      p.vy += GRAVITY * dt;
      p.x += p.vx * dt;
      this.resolvePlatforms(p, "x");
      p.y += p.vy * dt;
      p.onGround = false;
      this.resolvePlatforms(p, "y");
      p.x = clamp(p.x, 0, this.level.width - p.w);
      if (p.onGround) {
        p.lastSafe = { x: p.x, y: p.y };
        p.jumpsLeft = this.getExtraJumps();
      }

      p.invuln = Math.max(0, p.invuln - dt);
      p.attackCooldown = Math.max(0, p.attackCooldown - dt);
      p.throwCooldown = Math.max(0, p.throwCooldown - dt);
      p.attackTimer = Math.max(0, p.attackTimer - dt);

      p.stamina += (p.crouch ? 30 : 21) * dt;
      if (left || right) p.stamina -= (p.crouch ? 2 : 5) * dt;
      p.stamina = clamp(p.stamina, 0, p.maxStamina);

      p.noise = Math.abs(p.vx) / maxSpeed;
      if (p.crouch) p.noise *= 0.25;
      if (!p.onGround) p.noise += 0.35;
      if (p.attackTimer > 0) p.noise += 0.65;

      for (const hazard of this.level.hazards) {
        if (rectsOverlap(p, hazard)) {
          this.damagePlayer(24, hazard.type === "river" ? "Du glir i iskaldt elvevann." : "Du faller i ravinen og river deg opp.");
          this.respawnPlayer();
          break;
        }
      }

      if (p.y > this.level.height + 160) {
        this.damagePlayer(30, "Fallet slår luften ut av deg.");
        this.respawnPlayer();
      }

      if (p.health <= 0) this.gameOver();
    }

    resolvePlatforms(entity, axis) {
      for (const platform of this.level.platforms) {
        if (!rectsOverlap(entity, platform)) continue;
        if (axis === "x") {
          if (entity.vx > 0) entity.x = platform.x - entity.w;
          else if (entity.vx < 0) entity.x = platform.x + platform.w;
          entity.vx = 0;
        } else {
          if (entity.vy > 0) {
            entity.y = platform.y - entity.h;
            entity.vy = 0;
            entity.onGround = true;
          } else if (entity.vy < 0) {
            entity.y = platform.y + platform.h;
            entity.vy = 0;
          }
        }
      }
    }

    meleeAttack() {
      const p = this.player;
      p.attackCooldown = 0.34;
      p.attackTimer = 0.18;
      p.stamina -= 12;
      this.sound.play("spear", 0.35);
      const hitbox = {
        x: p.facing > 0 ? p.x + p.w - 4 : p.x - 54,
        y: p.y + 10,
        w: 58,
        h: 28
      };
      let hit = false;
      for (const animal of this.animals) {
        if (!animal.dead && rectsOverlap(hitbox, animal)) {
          hit = true;
          this.damageAnimal(animal, this.getMeleeDamage(), p.facing, "Spydet treffer rent.");
        }
      }
      if (!hit) this.emitDust(hitbox.x + hitbox.w / 2, hitbox.y + hitbox.h / 2, 4);
    }

    throwSpear() {
      const p = this.player;
      p.throwCooldown = 0.72;
      p.stamina -= 22;
      this.sound.play("spear", 0.45);
      this.projectiles.push({
        x: p.facing > 0 ? p.x + p.w : p.x - 18,
        y: p.y + 22,
        w: 22,
        h: 5,
        vx: p.facing * 560,
        vy: -40,
        life: 1.5,
        facing: p.facing,
        stuck: false
      });
    }

    updateProjectiles(dt) {
      for (const spear of this.projectiles) {
        if (spear.stuck) {
          spear.life -= dt;
          continue;
        }
        spear.vy += 400 * dt;
        spear.x += spear.vx * dt;
        spear.y += spear.vy * dt;
        spear.life -= dt;
        for (const platform of this.level.platforms) {
          if (rectsOverlap(spear, platform)) {
            spear.stuck = true;
            spear.vx = 0;
            spear.vy = 0;
            spear.life = 0.8;
          }
        }
        for (const animal of this.animals) {
          if (!animal.dead && rectsOverlap(spear, animal)) {
            this.damageAnimal(animal, this.getThrowDamage(), spear.facing, "Et kastet spyd borer seg inn i byttet.");
            spear.stuck = true;
            spear.life = 0.1;
            break;
          }
        }
      }
      this.projectiles = this.projectiles.filter((s) => s.life > 0);
    }

    damageAnimal(animal, amount, direction, text) {
      animal.hp -= amount;
      animal.hurtTimer = 0.24;
      animal.alert = 2.5;
      animal.state = animalStats[animal.type].behavior === "flee" ? "flee" : "charge";
      animal.vx = direction * 180;
      this.sound.play("hit", 0.45);
      this.shake = Math.max(this.shake, 0.28);
      this.emitBlood(animal.x + animal.w / 2, animal.y + animal.h / 2, 9);
      if (animal.hp <= 0) {
        this.killAnimal(animal);
      } else {
        this.log(text + ` ${animal.label[0].toUpperCase() + animal.label.slice(1)}et blir farlig.`);
      }
    }

    killAnimal(animal) {
      animal.dead = true;
      const stats = animalStats[animal.type];
      this.levelGains.meat += stats.meat || 0;
      this.levelGains.hides += stats.hides || 0;
      this.levelGains.bones += stats.bones || 0;
      this.levelGains.trophy += stats.trophy || 0;
      this.global.meat += stats.meat || 0;
      this.global.hides += stats.hides || 0;
      this.global.bones += stats.bones || 0;
      this.global.trophy += stats.trophy || 0;
      this.global.totalMeat += stats.meat || 0;
      this.global.totalHides += stats.hides || 0;
      this.global.totalBones += stats.bones || 0;
      this.global.totalTrophy += stats.trophy || 0;
      this.global.animals += 1;
      const scoreGain = 100 + (stats.meat || 0) * 35 + (stats.trophy || 0) * 300;
      this.global.score += scoreGain;
      this.emitBlood(animal.x + animal.w / 2, animal.y + animal.h / 2, 18);
      this.log(`Byttet faller. Stammen får ${stats.meat || 0} kjøtt, ${stats.hides || 0} skinn og håpet vokser ved bålet.`);
    }

    updateAnimals(dt) {
      const p = this.player;
      for (const a of this.animals) {
        if (a.dead) continue;
        const stats = animalStats[a.type];
        a.attackCooldown = Math.max(0, a.attackCooldown - dt);
        a.hurtTimer = Math.max(0, a.hurtTimer - dt);
        a.alert = Math.max(0, a.alert - dt);

        const pc = center(p);
        const ac = center(a);
        const dx = pc.x - ac.x;
        const dy = pc.y - ac.y;
        const dist = Math.hypot(dx, dy);
        const loudRange = stats.sense + p.noise * 185;

        if (dist < loudRange && Math.abs(dy) < 95) {
          if (stats.behavior === "flee") {
            a.state = "flee";
            a.alert = 1.3;
          } else if (stats.behavior === "skittish") {
            a.state = p.noise > 0.55 || dist < 88 ? "charge" : "watch";
            a.alert = 1.5;
          } else {
            a.state = "charge";
            a.alert = 2.0;
          }
        }

        let targetVx = 0;
        if (a.state === "calm") {
          if (a.x < a.patrol[0]) a.facing = 1;
          if (a.x + a.w > a.patrol[1]) a.facing = -1;
          targetVx = a.facing * stats.maxSpeed * 0.28;
          if (Math.random() < 0.005) a.facing *= -1;
        } else if (a.state === "watch") {
          a.facing = dx > 0 ? 1 : -1;
          targetVx = 0;
          if (a.alert <= 0) a.state = "calm";
        } else if (a.state === "flee") {
          a.facing = dx > 0 ? -1 : 1;
          targetVx = a.facing * stats.maxSpeed;
          if (a.alert <= 0) a.state = "calm";
        } else if (a.state === "charge") {
          a.facing = dx > 0 ? 1 : -1;
          targetVx = a.facing * stats.maxSpeed;
          if (dist > stats.sense + 220 && a.alert <= 0) a.state = "calm";
        }

        a.vx += (targetVx - a.vx) * clamp(dt * 5, 0, 1);
        a.vy += GRAVITY * dt;
        a.x += a.vx * dt;
        this.resolveAnimalWorld(a, "x");
        a.y += a.vy * dt;
        a.onGround = false;
        this.resolveAnimalWorld(a, "y");

        if (a.onGround && (a.x < 0 || a.x + a.w > this.level.width)) {
          a.facing *= -1;
          a.vx *= -0.6;
        }
        a.x = clamp(a.x, 0, this.level.width - a.w);

        const nearEdge = this.isNearPit(a, a.facing);
        if (nearEdge && a.onGround) {
          a.facing *= -1;
          a.vx = -a.vx * 0.55;
        }

        if (rectsOverlap(a, p) && p.invuln <= 0) {
          const chargeBonus = a.state === "charge" ? 1.25 : 0.7;
          this.damagePlayer(Math.round(stats.damage * chargeBonus), `Du blir truffet av ${stats.label} i panikk og kamp.`);
          p.vx = a.facing * 260;
          p.vy = -210;
          a.attackCooldown = 0.8;
        }
      }
    }

    resolveAnimalWorld(entity, axis) {
      this.resolvePlatforms(entity, axis);
      if (entity.y > this.level.height + 80) {
        entity.dead = true;
      }
    }

    isNearPit(a, direction) {
      const footX = direction > 0 ? a.x + a.w + 12 : a.x - 12;
      const footY = a.y + a.h + 8;
      for (const p of this.level.platforms) {
        if (footX >= p.x && footX <= p.x + p.w && footY >= p.y && footY <= p.y + p.h + 40) return false;
      }
      return true;
    }

    updatePickups(dt) {
      const p = this.player;
      for (const item of this.pickups) {
        if (item.taken) continue;
        item.bob += dt * 6;
        const box = { x: item.x, y: item.y + Math.sin(item.bob) * 3, w: item.w, h: item.h };
        if (rectsOverlap(p, box)) {
          item.taken = true;
          const s = pickupStats[item.kind];
          this.sound.play("pickup", 0.4);
          if (s.value === "heal") {
            p.health = clamp(p.health + 24, 0, p.maxHealth);
            this.levelGains.herbs += 1;
            this.global.herbs += 1;
            this.global.totalHerbs += 1;
            this.log("Du knuser en legeurt mellom fingrene. Blodet stopper, og pusten roer seg.");
          } else if (s.value === "stamina") {
            p.stamina = p.maxStamina;
            this.global.score += 35;
            this.log("Flintstein skjerper spydspissen. Neste kast kjennes tryggere.");
          } else {
            this.global.score += 125;
            this.log("Ravnesteinen blir lagt i posen. Noen i stammen vil lese varsler i den i kveld.");
          }
          this.emitSparkles(item.x + item.w / 2, item.y + item.h / 2, 12, s.color);
        }
      }
    }

    updateParticles(dt) {
      for (const particle of this.particles) {
        particle.life -= dt;
        particle.vy += particle.gravity * dt;
        particle.x += particle.vx * dt;
        particle.y += particle.vy * dt;
      }
      this.particles = this.particles.filter((p) => p.life > 0);
    }

    damagePlayer(amount, reason) {
      const p = this.player;
      if (p.invuln > 0) return;
      p.health = clamp(p.health - amount, 0, p.maxHealth);
      p.invuln = 1.0;
      this.global.damageTaken += amount;
      this.shake = Math.max(this.shake, 0.4);
      this.sound.play("hit", 0.55);
      this.emitBlood(p.x + p.w / 2, p.y + p.h / 2, 12);
      this.log(reason);
    }

    respawnPlayer() {
      const p = this.player;
      p.x = p.lastSafe.x;
      p.y = p.lastSafe.y - 12;
      p.vx = 0;
      p.vy = 0;
    }

    gameOver() {
      this.state = "gameOver";
      music.pause();
      this.log("Jakteren kommer ikke tilbake. Ved bålet blir det stille.");
    }

    restartLevel() {
      this.loadLevel(this.levelIndex);
      this.state = "playing";
      music.play().catch(() => {});
      this.log("Du trekker pusten dypt. Jakten begynner på nytt.");
    }

    checkExit() {
      const exit = this.level.exit;
      if (!rectsOverlap(this.player, exit)) return;
      const objective = this.level.objective;
      const done = this.hasMetObjective();
      if (done) {
        this.completeLevel();
      } else if (this.messageTimer <= 0.1) {
        const missing = this.missingObjectiveText();
        this.log(`Bålet er nær, men stammen trenger mer: ${missing}.`);
      }
    }

    hasMetObjective() {
      const o = this.level.objective;
      return (!o.meat || this.levelGains.meat >= o.meat)
        && (!o.hides || this.levelGains.hides >= o.hides)
        && (!o.trophy || this.levelGains.trophy >= o.trophy);
    }

    missingObjectiveText() {
      const o = this.level.objective;
      const parts = [];
      if (o.meat && this.levelGains.meat < o.meat) parts.push(`${o.meat - this.levelGains.meat} kjøtt`);
      if (o.hides && this.levelGains.hides < o.hides) parts.push(`${o.hides - this.levelGains.hides} skinn`);
      if (o.trophy && this.levelGains.trophy < o.trophy) parts.push("storhjorten");
      return parts.join(", ");
    }

    completeLevel() {
      if (this.state !== "playing") return;
      this.global.hunts += 1;
      const timeBonus = Math.max(0, Math.round(420 - this.global.time) * 2);
      const healthBonus = Math.round(this.player.health * 2);
      this.global.score += timeBonus + healthBonus;
      this.state = "levelComplete";
      this.log("Du vender tilbake med kjøtt, skinn og en historie som blir større for hver gang den fortelles.");
    }

    nextLevel() {
      if (this.levelIndex + 1 >= this.levels.length) {
        this.victory();
      } else {
        this.loadLevel(this.levelIndex + 1);
        this.state = "playing";
        this.message = "Stammen følger elven videre. Neste jakt blir farligere.";
        this.messageTimer = 5;
      }
    }

    victory() {
      this.state = "victory";
      this.best = Math.max(this.best, this.global.score);
      localStorage.setItem("stammen_best_score", String(this.best));
      music.pause();
    }

    log(text) {
      this.message = text;
      this.messageTimer = 5.2;
    }

    updateCamera(dt) {
      const maxCamX = Math.max(0, this.level.width - WIDTH);
      const maxCamY = Math.max(0, this.level.height - HEIGHT);
      const targetX = clamp(this.player.x + this.player.w / 2 - WIDTH * 0.42, 0, maxCamX);
      const targetY = clamp(this.player.y + this.player.h / 2 - HEIGHT * 0.62, 0, maxCamY);
      this.camera.x += (targetX - this.camera.x) * clamp(dt * 6, 0, 1);
      this.camera.y += (targetY - this.camera.y) * clamp(dt * 5, 0, 1);
    }

    emitDust(x, y, count) {
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x, y,
          vx: rand(-80, 80),
          vy: rand(-160, -20),
          life: rand(0.25, 0.55),
          maxLife: 0.55,
          gravity: 420,
          color: ["#7c6a47", "#9a8254", "#5d533e"][Math.floor(rand(0, 3))],
          size: rand(2, 5)
        });
      }
    }

    emitBlood(x, y, count) {
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x, y,
          vx: rand(-130, 130),
          vy: rand(-190, 40),
          life: rand(0.25, 0.65),
          maxLife: 0.65,
          gravity: 720,
          color: ["#7c1f1f", "#a53023", "#4a1514"][Math.floor(rand(0, 3))],
          size: rand(2, 4)
        });
      }
    }

    emitSparkles(x, y, count, color) {
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x, y,
          vx: rand(-80, 80),
          vy: rand(-120, -20),
          life: rand(0.4, 0.85),
          maxLife: 0.85,
          gravity: 160,
          color,
          size: rand(2, 4)
        });
      }
    }

    draw() {
      ctx.save();
      ctx.clearRect(0, 0, WIDTH, HEIGHT);
      if (this.shake > 0 && this.state === "playing") {
        ctx.translate(rand(-this.shake * 7, this.shake * 7), rand(-this.shake * 4, this.shake * 4));
      }

      if (this.state === "title") {
        this.drawTitleBackdrop();
        ctx.restore();
        return;
      }

      this.drawWorld();
      this.drawEntities();
      this.drawUI();

      if (this.state === "paused") this.drawPause();
      if (this.state === "levelComplete") this.drawLevelComplete();
      if (this.state === "camp") this.drawCamp();
      if (this.state === "gameOver") this.drawGameOver();
      if (this.state === "victory") this.drawVictory();

      ctx.restore();
    }

    drawTitleBackdrop() {
      if (this.assets.title.complete) {
        ctx.drawImage(this.assets.title, 0, 0, WIDTH, HEIGHT);
      } else {
        ctx.fillStyle = "#111a16";
        ctx.fillRect(0, 0, WIDTH, HEIGHT);
      }
    }

    drawWorld() {
      this.drawSky();
      ctx.save();
      ctx.translate(-Math.floor(this.camera.x), -Math.floor(this.camera.y));
      this.drawParallax();
      this.drawHazards();
      this.drawDecor();
      this.drawPlatforms();
      this.drawExit();
      ctx.restore();
    }

    drawSky() {
      const g = ctx.createLinearGradient(0, 0, 0, HEIGHT);
      if (this.level.ambient === "ravine") {
        g.addColorStop(0, "#23304a");
        g.addColorStop(0.42, "#48392a");
        g.addColorStop(1, "#151411");
      } else {
        g.addColorStop(0, "#263d55");
        g.addColorStop(0.48, "#73523a");
        g.addColorStop(1, "#172219");
      }
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, WIDTH, HEIGHT);
      ctx.fillStyle = "rgba(255, 230, 170, 0.09)";
      for (let x = -80; x < WIDTH + 80; x += 38) {
        ctx.fillRect((x - this.camera.x * 0.08) % (WIDTH + 140), 74 + (x % 4), 24, 2);
      }
    }

    drawParallax() {
      const cx = this.camera.x;
      const farY = this.level.ambient === "ravine" ? 268 : 250;
      ctx.fillStyle = this.level.ambient === "ravine" ? "#2c2a2d" : "#25313b";
      for (let x = -200; x < this.level.width + 400; x += 230) {
        const sx = x + (cx * 0.24) % 230 - 250;
        ctx.beginPath();
        ctx.moveTo(sx, farY);
        ctx.lineTo(sx + 90, farY - 115 - (x % 40));
        ctx.lineTo(sx + 190, farY);
        ctx.closePath();
        ctx.fill();
      }

      ctx.fillStyle = this.level.ambient === "ravine" ? "#222720" : "#183526";
      for (let x = -100; x < this.level.width + 200; x += 96) {
        const sx = x + (cx * 0.46) % 96 - 120;
        this.drawPine(sx, 385 + ((x / 96) % 3) * 10, 1.25, true);
      }
    }

    drawHazards() {
      for (const h of this.level.hazards) {
        if (h.type === "river") {
          ctx.fillStyle = "#183d4d";
          ctx.fillRect(h.x, h.y, h.w, h.h);
          ctx.fillStyle = "#5f93a0";
          for (let y = h.y + 8; y < h.y + h.h; y += 12) {
            ctx.fillRect(h.x + 4, y, h.w - 8, 3);
          }
        } else {
          ctx.fillStyle = "#080908";
          ctx.fillRect(h.x, h.y, h.w, h.h);
          ctx.fillStyle = "#2b211a";
          ctx.fillRect(h.x, h.y, 5, h.h);
          ctx.fillRect(h.x + h.w - 5, h.y, 5, h.h);
        }
      }
    }

    drawDecor() {
      for (const d of this.decor) {
        if (d.x < this.camera.x - 120 || d.x > this.camera.x + WIDTH + 120) continue;
        if (d.type === "grass") {
          ctx.fillStyle = "#5f743e";
          for (let i = 0; i < 4; i++) {
            ctx.fillRect(d.x + i * 4, d.y - (i % 2) * 5, 2, 10);
          }
        } else if (d.type === "tree") {
          this.drawPine(d.x, d.y, d.s, false);
        } else {
          ctx.fillStyle = "#6d6a5f";
          ctx.fillRect(d.x, d.y, 18 * d.s, 7 * d.s);
          ctx.fillStyle = "#8a8677";
          ctx.fillRect(d.x + 3, d.y - 3, 8 * d.s, 4 * d.s);
        }
      }
    }

    drawPine(x, y, s, muted) {
      const trunk = muted ? "#242419" : "#48301e";
      const leaf = muted ? "#17251e" : "#244d32";
      ctx.fillStyle = trunk;
      ctx.fillRect(x - 4 * s, y - 48 * s, 8 * s, 54 * s);
      ctx.fillStyle = leaf;
      ctx.beginPath();
      ctx.moveTo(x, y - 122 * s);
      ctx.lineTo(x - 33 * s, y - 54 * s);
      ctx.lineTo(x + 33 * s, y - 54 * s);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = muted ? "#14211b" : "#1d422d";
      ctx.beginPath();
      ctx.moveTo(x, y - 90 * s);
      ctx.lineTo(x - 43 * s, y - 20 * s);
      ctx.lineTo(x + 43 * s, y - 20 * s);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = muted ? "#101b16" : "#183a28";
      ctx.beginPath();
      ctx.moveTo(x, y - 60 * s);
      ctx.lineTo(x - 48 * s, y + 10 * s);
      ctx.lineTo(x + 48 * s, y + 10 * s);
      ctx.closePath();
      ctx.fill();
    }

    drawPlatforms() {
      for (const p of this.level.platforms) {
        if (p.x + p.w < this.camera.x - 50 || p.x > this.camera.x + WIDTH + 50) continue;
        ctx.fillStyle = p.type === "stone" ? "#6b6b62" : "#654529";
        ctx.fillRect(p.x, p.y, p.w, p.h);
        ctx.fillStyle = p.type === "stone" ? "#8b8c81" : "#4f7338";
        ctx.fillRect(p.x, p.y, p.w, 8);
        ctx.fillStyle = p.type === "stone" ? "#54564f" : "#3d2b1c";
        for (let x = p.x; x < p.x + p.w; x += TILE) {
          for (let y = p.y + 12; y < p.y + p.h; y += TILE) {
            if (((x + y) / TILE) % 2 < 1) ctx.fillRect(x, y, 8, 4);
          }
        }
      }
    }

    drawExit() {
      const e = this.level.exit;
      ctx.fillStyle = "#432513";
      ctx.fillRect(e.x + 38, e.y + 44, 44, 14);
      ctx.strokeStyle = "#6b3d1c";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(e.x + 33, e.y + 56);
      ctx.lineTo(e.x + 62, e.y + 36);
      ctx.lineTo(e.x + 88, e.y + 56);
      ctx.stroke();
      ctx.fillStyle = "#d74d23";
      ctx.fillRect(e.x + 55, e.y + 30, 10, 25);
      ctx.fillStyle = "#ffc45e";
      ctx.fillRect(e.x + 62, e.y + 36, 9, 19);
      ctx.fillStyle = "#f3e0a6";
      ctx.font = "14px monospace";
      ctx.fillText(e.label, e.x + 26, e.y + 78);
      if (this.hasMetObjective()) {
        ctx.fillStyle = "rgba(255, 220, 130, 0.28)";
        ctx.fillRect(e.x, e.y, e.w, e.h);
      }
    }

    drawEntities() {
      ctx.save();
      ctx.translate(-Math.floor(this.camera.x), -Math.floor(this.camera.y));
      for (const item of this.pickups) {
        if (!item.taken) this.drawPickup(item);
      }
      for (const animal of this.animals) {
        if (!animal.dead) this.drawAnimal(animal);
      }
      for (const spear of this.projectiles) this.drawProjectile(spear);
      this.drawPlayer(this.player);
      this.drawParticles();
      ctx.restore();
    }

    drawPickup(item) {
      const s = pickupStats[item.kind];
      const y = item.y + Math.sin(item.bob) * 3;
      ctx.fillStyle = "rgba(0,0,0,0.25)";
      ctx.fillRect(item.x + 2, y + 22, 20, 4);
      ctx.fillStyle = s.color;
      if (item.kind === "herb") {
        ctx.fillRect(item.x + 10, y + 6, 4, 18);
        ctx.fillRect(item.x + 5, y + 9, 9, 5);
        ctx.fillRect(item.x + 12, y + 3, 9, 5);
      } else if (item.kind === "flint") {
        ctx.beginPath();
        ctx.moveTo(item.x + 12, y + 2);
        ctx.lineTo(item.x + 22, y + 12);
        ctx.lineTo(item.x + 13, y + 23);
        ctx.lineTo(item.x + 3, y + 15);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#e8ede1";
        ctx.fillRect(item.x + 12, y + 6, 5, 4);
      } else {
        ctx.fillRect(item.x + 7, y + 5, 12, 14);
        ctx.fillStyle = "#8c6a34";
        ctx.fillRect(item.x + 10, y + 1, 5, 22);
      }
    }

    drawProjectile(spear) {
      ctx.save();
      ctx.translate(spear.x + spear.w / 2, spear.y + spear.h / 2);
      ctx.rotate(spear.facing > 0 ? 0.1 : Math.PI - 0.1);
      ctx.fillStyle = "#785839";
      ctx.fillRect(-12, -2, 25, 4);
      ctx.fillStyle = "#c8c6b0";
      ctx.beginPath();
      ctx.moveTo(16, 0);
      ctx.lineTo(8, -5);
      ctx.lineTo(8, 5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    drawPlayer(p) {
      const flicker = p.invuln > 0 && Math.floor(performance.now() / 80) % 2 === 0;
      if (flicker) return;
      const x = p.x;
      const y = p.y;
      const f = p.facing;
      ctx.fillStyle = "rgba(0,0,0,0.28)";
      ctx.fillRect(x + 4, y + p.h - 3, p.w - 4, 5);

      // legs
      ctx.fillStyle = "#392618";
      ctx.fillRect(x + 8, y + 35, 8, 18);
      ctx.fillRect(x + 20, y + 35, 8, 18);

      // fur tunic
      ctx.fillStyle = p.crouch ? "#604832" : "#745238";
      ctx.fillRect(x + 6, y + 18, 24, 24);
      ctx.fillStyle = "#a37b50";
      ctx.fillRect(x + 8, y + 20, 20, 6);

      // head/hair
      ctx.fillStyle = "#b78358";
      ctx.fillRect(x + 10, y + 5, 16, 15);
      ctx.fillStyle = "#2a1c13";
      ctx.fillRect(x + 8, y + 2, 20, 7);
      ctx.fillRect(x + (f > 0 ? 22 : 8), y + 10, 5, 8);

      // arm and spear
      ctx.fillStyle = "#b78358";
      ctx.fillRect(x + (f > 0 ? 23 : 2), y + 23, 9, 7);
      if (p.attackTimer > 0) {
        ctx.strokeStyle = "#d2c49b";
        ctx.lineWidth = 4;
        ctx.beginPath();
        const sx = f > 0 ? x + 28 : x + 6;
        ctx.moveTo(sx, y + 25);
        ctx.lineTo(sx + f * 62, y + 17);
        ctx.stroke();
        ctx.fillStyle = "#d8d3bd";
        ctx.fillRect(sx + f * 62 - (f > 0 ? 0 : 8), y + 13, 8, 8);
      } else {
        ctx.strokeStyle = "#a47a43";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x + (f > 0 ? 25 : 9), y + 14);
        ctx.lineTo(x + (f > 0 ? 42 : -6), y + 46);
        ctx.stroke();
      }
    }

    drawAnimal(a) {
      const stats = animalStats[a.type];
      const x = a.x;
      const y = a.y;
      const f = a.facing;
      const hurt = a.hurtTimer > 0;
      ctx.fillStyle = "rgba(0,0,0,0.25)";
      ctx.fillRect(x + 4, y + a.h - 2, a.w - 8, 5);
      ctx.fillStyle = hurt ? "#b9513b" : stats.color;

      if (a.type === "hare") {
        ctx.fillRect(x + 5, y + 9, 20, 12);
        ctx.fillRect(x + (f > 0 ? 21 : 2), y + 4, 8, 9);
        ctx.fillRect(x + (f > 0 ? 22 : 1), y - 5, 4, 12);
        ctx.fillRect(x + (f > 0 ? 27 : 6), y - 3, 4, 10);
        ctx.fillStyle = "#2d1b12";
        ctx.fillRect(x + (f > 0 ? 27 : 2), y + 8, 2, 2);
      } else if (a.type === "wolf") {
        ctx.fillRect(x + 8, y + 12, 32, 13);
        ctx.fillRect(x + (f > 0 ? 38 : 2), y + 7, 13, 11);
        ctx.fillRect(x + (f > 0 ? 50 : 0), y + 10, 5, 4);
        ctx.fillStyle = "#444943";
        ctx.fillRect(x + 10, y + 7, 18, 8);
        ctx.fillStyle = "#2c2f2c";
        for (const lx of [11, 22, 34, 43]) ctx.fillRect(x + lx, y + 24, 4, 10);
      } else {
        // deer/boar/stag body
        if (a.type === "boar") {
          ctx.fillRect(x + 7, y + 12, 38, 17);
          ctx.fillRect(x + (f > 0 ? 42 : 2), y + 10, 13, 12);
          ctx.fillStyle = "#3a2b21";
          ctx.fillRect(x + 8, y + 6, 34, 9);
          ctx.fillStyle = "#f0e0b8";
          ctx.fillRect(x + (f > 0 ? 53 : 0), y + 18, 7, 2);
        } else {
          ctx.fillRect(x + 8, y + 22, a.w - 28, 18);
          ctx.fillRect(x + (f > 0 ? a.w - 24 : 7), y + 10, 18, 22);
          ctx.fillRect(x + (f > 0 ? a.w - 7 : 1), y + 15, 10, 9);
          ctx.fillStyle = "#4f321f";
          for (const lx of [12, 26, a.w - 36, a.w - 22]) ctx.fillRect(x + lx, y + 38, 5, a.h - 38);
          // antlers
          ctx.strokeStyle = "#d7c28b";
          ctx.lineWidth = a.type === "stag" ? 3 : 2;
          const hx = x + (f > 0 ? a.w - 3 : 3);
          const hy = y + 10;
          ctx.beginPath();
          ctx.moveTo(hx, hy);
          ctx.lineTo(hx + f * 18, hy - 18);
          ctx.moveTo(hx + f * 8, hy - 9);
          ctx.lineTo(hx + f * 25, hy - 12);
          ctx.moveTo(hx + f * 15, hy - 15);
          ctx.lineTo(hx + f * 15, hy - 29);
          ctx.moveTo(hx + f * 19, hy - 17);
          ctx.lineTo(hx + f * 30, hy - 25);
          if (a.type === "stag") {
            ctx.moveTo(hx + f * 8, hy - 9);
            ctx.lineTo(hx + f * 9, hy - 24);
            ctx.moveTo(hx + f * 24, hy - 12);
            ctx.lineTo(hx + f * 36, hy - 17);
          }
          ctx.stroke();
        }
        ctx.fillStyle = "#18130f";
        ctx.fillRect(x + (f > 0 ? a.w - 5 : 5), y + 17, 3, 3);
      }

      // alert mark
      if (a.state !== "calm") {
        ctx.fillStyle = a.state === "charge" ? "#ffca5c" : "#f1edc9";
        ctx.font = "18px monospace";
        ctx.fillText(a.state === "charge" ? "!" : "?", x + a.w / 2 - 4, y - 12);
      }

      if (a.hp < a.maxHp) {
        ctx.fillStyle = "#2b1612";
        ctx.fillRect(x, y - 8, a.w, 5);
        ctx.fillStyle = "#b63228";
        ctx.fillRect(x, y - 8, Math.max(0, (a.hp / a.maxHp) * a.w), 5);
      }
    }

    drawParticles() {
      for (const p of this.particles) {
        const alpha = clamp(p.life / p.maxLife, 0, 1);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
        ctx.globalAlpha = 1;
      }
    }

    drawUI() {
      ctx.fillStyle = "rgba(8, 10, 8, 0.66)";
      ctx.fillRect(12, 12, 390, 96);
      ctx.strokeStyle = "#7a653a";
      ctx.lineWidth = 2;
      ctx.strokeRect(12, 12, 390, 96);

      ctx.font = "18px monospace";
      ctx.fillStyle = "#f2dfad";
      ctx.fillText(this.level.name, 25, 36);
      ctx.font = "14px monospace";
      ctx.fillStyle = "#cdbb88";
      ctx.fillText(this.level.subtitle, 25, 56);

      this.drawBar(25, 68, 160, 14, this.player.health / this.player.maxHealth, "#b33428", `Helse ${Math.ceil(this.player.health)}/${this.player.maxHealth}`);
      this.drawBar(210, 68, 160, 14, this.player.stamina / this.player.maxStamina, "#d4a64c", `Pust ${Math.ceil(this.player.stamina)}/${this.player.maxStamina}`);

      ctx.fillStyle = "rgba(8, 10, 8, 0.66)";
      ctx.fillRect(WIDTH - 310, 12, 298, 96);
      ctx.strokeStyle = "#7a653a";
      ctx.strokeRect(WIDTH - 310, 12, 298, 96);
      ctx.fillStyle = "#f2dfad";
      ctx.font = "15px monospace";
      ctx.fillText(`Kjøtt ${this.levelGains.meat}/${this.level.objective.meat || 0}`, WIDTH - 292, 32);
      ctx.fillText(`Skinn ${this.levelGains.hides}/${this.level.objective.hides || 0}`, WIDTH - 292, 50);
      ctx.fillText(`Lager ${this.global.meat} kjøtt / ${this.global.hides} skinn / ${this.global.bones} bein`, WIDTH - 292, 68);
      const trophyNeed = this.level.objective.trophy ? ` Trofé ${this.levelGains.trophy}/${this.level.objective.trophy}` : "";
      ctx.fillText(`Poeng ${this.global.score}${trophyNeed}`, WIDTH - 292, 86);

      if (this.messageTimer > 0) {
        drawTextBox(this.message, 18, HEIGHT - 92, 620, { font: "16px monospace", color: "#f4dfaa" });
      }

      if (this.storyTimer > 0 && this.state === "playing") {
        drawTextBox(this.level.objective.text, 230, 124, 500, { font: "16px monospace", bg: "rgba(18, 20, 15, 0.9)" });
      }

      ctx.fillStyle = "rgba(0,0,0,0.45)";
      ctx.fillRect(WIDTH - 335, HEIGHT - 36, 323, 24);
      ctx.fillStyle = "#d8c897";
      ctx.font = "13px monospace";
      ctx.fillText("A/D: løp  Space: hopp + dobbelthopp  J: støt  K: kast", WIDTH - 325, HEIGHT - 20);
    }

    drawBar(x, y, w, h, pct, color, label) {
      ctx.fillStyle = "#18130d";
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = color;
      ctx.fillRect(x, y, Math.max(0, pct * w), h);
      ctx.strokeStyle = "#8b7443";
      ctx.strokeRect(x, y, w, h);
      ctx.fillStyle = "#f3e1ab";
      ctx.font = "11px monospace";
      ctx.fillText(label, x + 4, y + 11);
    }

    drawPause() {
      this.drawOverlay("Pause", "Trykk P for å fortsette. Trommene venter i mørket.", "P");
    }

    drawGameOver() {
      this.drawOverlay("Jakteren faller", "Stammen forteller historien i lav stemme. Trykk Enter for å forsøke brettet igjen.", "Enter");
    }

    drawLevelComplete() {
      const lines = [
        `${this.level.name} fullført`,
        `Kjøtt: ${this.levelGains.meat}   Skinn: ${this.levelGains.hides}   Bein: ${this.levelGains.bones}`,
        `Helsebonus og tidsbonus er lagt til. Poeng: ${this.global.score}`,
        this.levelIndex + 1 < this.levels.length ? "Trykk Enter for neste brett." : "Trykk Enter for sluttresultat."
      ];
      this.drawOverlay(lines[0], lines.slice(1).join("\n"), "Enter");
    }

    drawCamp() {
      ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
      ctx.fillRect(0, 0, WIDTH, HEIGHT);
      const boxW = 760;
      const boxH = 360;
      const x = (WIDTH - boxW) / 2;
      const y = (HEIGHT - boxH) / 2;
      ctx.fillStyle = "rgba(18, 22, 16, 0.96)";
      ctx.fillRect(x, y, boxW, boxH);
      ctx.strokeStyle = "#8b7443";
      ctx.lineWidth = 4;
      ctx.strokeRect(x, y, boxW, boxH);

      ctx.fillStyle = "#f0cf82";
      ctx.font = "30px monospace";
      ctx.fillText("Leiren venter", x + 28, y + 44);
      ctx.fillStyle = "#f3e1ab";
      ctx.font = "16px monospace";
      ctx.fillText("Bruk ressursene du har tatt med hjem før neste brett.", x + 28, y + 72);
      ctx.fillText(`Lager: ${this.global.meat} kjøtt, ${this.global.hides} skinn, ${this.global.bones} bein, ${this.global.herbs} urter`, x + 28, y + 98);

      const entries = [
        ["1", "jump"],
        ["2", "vitality"],
        ["3", "spear"]
      ];
      entries.forEach((entry, i) => {
        const [key, name] = entry;
        const def = upgradeDefs[name];
        const cost = this.getUpgradeCost(name);
        const level = this.upgrades[name];
        const rowY = y + 138 + i * 64;
        ctx.fillStyle = "rgba(40, 32, 20, 0.72)";
        ctx.fillRect(x + 24, rowY - 18, boxW - 48, 46);
        ctx.strokeStyle = "#5f4b28";
        ctx.strokeRect(x + 24, rowY - 18, boxW - 48, 46);
        ctx.fillStyle = "#f4dfaa";
        ctx.font = "18px monospace";
        ctx.fillText(`[${key}] ${def.label}  Nivå ${level}/${def.max}`, x + 36, rowY);
        ctx.font = "14px monospace";
        ctx.fillStyle = "#d4c08e";
        const suffix = level >= def.max ? "FULLT" : `Kostnad: ${this.formatCost(cost)}`;
        ctx.fillText(`${def.desc} ${suffix}`, x + 36, rowY + 18);
      });

      ctx.fillStyle = "#d6c38e";
      ctx.font = "15px monospace";
      ctx.fillText("Trykk 1, 2 eller 3 for å kjøpe oppgraderinger. Trykk Enter for neste brett.", x + 28, y + boxH - 28);
    }

    drawVictory() {
      const minutes = Math.floor(this.global.time / 60);
      const seconds = Math.floor(this.global.time % 60).toString().padStart(2, "0");
      const text = [
        "Stammen overlever natten.",
        `Total fangst: ${this.global.totalMeat} kjøtt, ${this.global.totalHides} skinn, ${this.global.totalBones} bein og ${this.global.totalHerbs} urter.`,
        `Dyr felt: ${this.global.animals}. Skade tatt: ${this.global.damageTaken}. Tid: ${minutes}:${seconds}.`,
        `Poeng: ${this.global.score}. Beste poengsum: ${this.best}.`,
        "Trykk Enter for ny jakt."
      ].join("\n");
      this.drawOverlay("Hjemkomst", text, "Enter");
    }

    drawOverlay(title, text, key) {
      ctx.fillStyle = "rgba(0, 0, 0, 0.66)";
      ctx.fillRect(0, 0, WIDTH, HEIGHT);
      const boxW = 620;
      const boxH = 280;
      const x = (WIDTH - boxW) / 2;
      const y = (HEIGHT - boxH) / 2;
      ctx.fillStyle = "rgba(20, 23, 18, 0.95)";
      ctx.fillRect(x, y, boxW, boxH);
      ctx.strokeStyle = "#8b7443";
      ctx.lineWidth = 4;
      ctx.strokeRect(x, y, boxW, boxH);
      ctx.fillStyle = "#f0cf82";
      ctx.font = "34px monospace";
      ctx.fillText(title, x + 28, y + 52);
      ctx.fillStyle = "#f3e1ab";
      ctx.font = "18px monospace";
      const lines = text.split("\n");
      for (let i = 0; i < lines.length; i++) {
        ctx.fillText(lines[i], x + 30, y + 95 + i * 30);
      }
      ctx.fillStyle = "#c0a46f";
      ctx.font = "14px monospace";
      ctx.fillText(`[${key}]`, x + boxW - 95, y + boxH - 24);
    }
  }

  async function loadLevels() {
    try {
      const response = await fetch("data/levels.json", { cache: "no-store" });
      if (!response.ok) throw new Error("Kunne ikke laste levels.json");
      const data = await response.json();
      return data.levels;
    } catch (error) {
      console.warn("Bruker innebygget brettdata. Dette er normalt hvis du åpner index.html direkte fra filsystemet.", error);
      return FALLBACK_LEVELS.levels;
    }
  }

  let game = null;

  howButton.addEventListener("click", () => {
    howTo.classList.toggle("hidden");
  });

  startButton.addEventListener("click", async () => {
    startPanel.classList.add("hidden");
    if (!game) {
      const levels = await loadLevels();
      game = new Game(levels);
    }
    game.start();
    canvas.focus();
  });

  window.addEventListener("keydown", (event) => {
    const code = event.code;
    const blocked = ["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];
    if (blocked.includes(code)) event.preventDefault();
    const existing = keys.get(code);
    if (!existing || !existing.pressed) {
      keys.set(code, { pressed: true, consumed: false });
    }
  });

  window.addEventListener("keyup", (event) => {
    keys.set(event.code, { pressed: false, consumed: false });
  });

  // Draw title image before the Game object is created.
  const titleImage = new Image();
  titleImage.onload = () => {
    ctx.drawImage(titleImage, 0, 0, WIDTH, HEIGHT);
  };
  titleImage.src = "assets/images/title_scene.png";
})();
