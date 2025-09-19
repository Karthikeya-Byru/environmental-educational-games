class SortingWasteGame extends Phaser.Scene {
  constructor() {
    super({ key: 'SortingWasteGame' });
    this.score = 0;
    this.timeLeft = 60;
    this.itemsGenerated = 0;
    this.maxItems = 15;
    this.currentItems = [];
  }

  preload() {
    this.createAssets();
  }

  createAssets() {
    // Create background
    const bg = this.add.graphics();
    bg.fillStyle(0x87CEEB);
    bg.fillRect(0, 0, 800, 600);
    bg.generateTexture('background', 800, 600);
    bg.destroy();

    // Create bins
    this.createBins();
    
    // Create waste items
    this.createWasteItems();
  }

  createBins() {
    // Green bin
    const green = this.add.graphics();
    green.fillStyle(0x228B22);
    green.fillRect(0, 0, 100, 120);
    green.lineStyle(3, 0x006400);
    green.strokeRect(0, 0, 100, 120);
    green.generateTexture('greenBin', 100, 120);
    green.destroy();

    // Blue bin
    const blue = this.add.graphics();
    blue.fillStyle(0x4169E1);
    blue.fillRect(0, 0, 100, 120);
    blue.lineStyle(3, 0x000080);
    blue.strokeRect(0, 0, 100, 120);
    blue.generateTexture('blueBin', 100, 120);
    blue.destroy();

    // Red bin
    const red = this.add.graphics();
    red.fillStyle(0xDC143C);
    red.fillRect(0, 0, 100, 120);
    red.lineStyle(3, 0x8B0000);
    red.strokeRect(0, 0, 100, 120);
    red.generateTexture('redBin', 100, 120);
    red.destroy();
  }

  createWasteItems() {
    // Banana (wet waste)
    const banana = this.add.graphics();
    banana.fillStyle(0xFFFF00);
    banana.fillCircle(25, 25, 20);
    banana.fillStyle(0x228B22);
    banana.fillRect(22, 5, 6, 10);
    banana.generateTexture('banana', 50, 50);
    banana.destroy();

    // Bottle (dry waste)
    const bottle = this.add.graphics();
    bottle.fillStyle(0x87CEEB);
    bottle.fillRect(15, 10, 20, 30);
    bottle.fillStyle(0x000080);
    bottle.fillRect(20, 5, 10, 10);
    bottle.generateTexture('bottle', 50, 50);
    bottle.destroy();

    // Battery (hazardous waste)
    const battery = this.add.graphics();
    battery.fillStyle(0x2F4F4F);
    battery.fillRect(15, 15, 20, 25);
    battery.fillStyle(0xFF0000);
    battery.fillRect(20, 10, 10, 10);
    battery.generateTexture('battery', 50, 50);
    battery.destroy();

    // Paper (dry waste)
    const paper = this.add.graphics();
    paper.fillStyle(0xFFFFF0);
    paper.fillRect(10, 10, 30, 30);
    paper.lineStyle(1, 0x000000);
    paper.strokeRect(10, 10, 30, 30);
    paper.generateTexture('paper', 50, 50);
    paper.destroy();
  }

  create() {
    // Add background
    this.add.image(400, 300, 'background');

    // Add title
    this.add.text(400, 50, 'Waste Sorting Game', {
      fontSize: '32px',
      fill: '#000000',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    // Add instructions
    this.add.text(400, 90, 'Drag items to correct bins: Green=Wet, Blue=Dry, Red=Hazardous', {
      fontSize: '16px',
      fill: '#000000',
      backgroundColor: '#FFFFFF',
      padding: { x: 10, y: 5 }
    }).setOrigin(0.5);

    // Create bins
    this.setupBins();

    // Create UI
    this.setupUI();

    // Generate items
    this.generateItems();

    // Setup drag and drop
    this.setupDragDrop();

    // Start timer
    this.startTimer();
  }

  setupBins() {
    this.bins = {
      green: this.add.image(150, 450, 'greenBin').setInteractive(),
      blue: this.add.image(400, 450, 'blueBin').setInteractive(),
      red: this.add.image(650, 450, 'redBin').setInteractive()
    };

    // Add labels
    this.add.text(150, 530, 'WET\nOrganic', { fontSize: '14px', fill: '#000000', align: 'center' }).setOrigin(0.5);
    this.add.text(400, 530, 'DRY\nRecyclable', { fontSize: '14px', fill: '#000000', align: 'center' }).setOrigin(0.5);
    this.add.text(650, 530, 'HAZARDOUS\nDangerous', { fontSize: '14px', fill: '#000000', align: 'center' }).setOrigin(0.5);
  }

  setupUI() {
    this.scoreText = this.add.text(16, 16, 'Score: 0', {
      fontSize: '24px',
      fill: '#000000',
      backgroundColor: '#FFFFFF',
      padding: { x: 10, y: 5 }
    });

    this.timerText = this.add.text(784, 16, `Time: ${this.timeLeft}`, {
      fontSize: '24px',
      fill: '#000000',
      backgroundColor: '#FFFFFF',
      padding: { x: 10, y: 5 }
    }).setOrigin(1, 0);
  }

  generateItems() {
    const itemTypes = [
      { texture: 'banana', correct: 'green', name: 'Banana' },
      { texture: 'bottle', correct: 'blue', name: 'Bottle' },
      { texture: 'battery', correct: 'red', name: 'Battery' },
      { texture: 'paper', correct: 'blue', name: 'Paper' }
    ];

    for (let i = 0; i < 4 && this.itemsGenerated < this.maxItems; i++) {
      const itemType = Phaser.Utils.Array.GetRandom(itemTypes);
      const x = Phaser.Math.Between(100, 700);
      const y = Phaser.Math.Between(150, 300);

      const item = this.add.image(x, y, itemType.texture);
      item.setInteractive();
      item.setData('correct', itemType.correct);
      item.setData('name', itemType.name);
      item.setData('startX', x);
      item.setData('startY', y);

      // Add name below the image
      const nameText = this.add.text(x, y + 40, itemType.name, {
        fontSize: '14px',
        fill: '#000000',
        align: 'center'
      }).setOrigin(0.5);
      item.setData('nameText', nameText);

      this.input.setDraggable(item);
      this.currentItems.push(item);
      this.itemsGenerated++;
    }
  }

  setupDragDrop() {
    this.input.on('dragstart', (pointer, gameObject) => {
      gameObject.setScale(1.2);
      gameObject.setTint(0xFFFFCC);
    });

    this.input.on('drag', (pointer, gameObject, dragX, dragY) => {
      gameObject.x = dragX;
      gameObject.y = dragY;
    });

    this.input.on('dragend', (pointer, gameObject) => {
      gameObject.setScale(1.0);
      gameObject.clearTint();

      let dropped = false;
      
      Object.keys(this.bins).forEach(binType => {
        const bin = this.bins[binType];
        const distance = Phaser.Math.Distance.Between(
          gameObject.x, gameObject.y,
          bin.x, bin.y
        );

        if (distance < 70) {
          dropped = true;
          this.handleDrop(gameObject, binType);
        }
      });

      if (!dropped) {
        gameObject.x = gameObject.getData('startX');
        gameObject.y = gameObject.getData('startY');
      }
    });
  }

  handleDrop(item, binType) {
    const correctBin = item.getData('correct');

    if (binType === correctBin) {
      this.score += 10;
      this.showFeedback(item.x, item.y, '+10', '#00FF00');
    } else {
      this.score -= 5;
      this.showFeedback(item.x, item.y, '-5', '#FF0000');
    }

    this.scoreText.setText(`Score: ${this.score}`);

    // Remove item and its name text
    const index = this.currentItems.indexOf(item);
    if (index > -1) {
      this.currentItems.splice(index, 1);
    }
    item.getData('nameText').destroy();
    item.destroy();

    // Generate new items
    if (this.currentItems.length < 2 && this.itemsGenerated < this.maxItems) {
      this.time.delayedCall(1000, () => this.generateItems());
    }

    // Check if game complete
    if (this.itemsGenerated >= this.maxItems && this.currentItems.length === 0) {
      this.endGame();
    }
  }

  showFeedback(x, y, text, color) {
    const feedback = this.add.text(x, y, text, {
      fontSize: '24px',
      fill: color,
      fontStyle: 'bold'
    }).setOrigin(0.5);

    this.tweens.add({
      targets: feedback,
      y: y - 50,
      alpha: 0,
      duration: 1000,
      onComplete: () => feedback.destroy()
    });
  }

  startTimer() {
    this.timeEvent = this.time.addEvent({
      delay: 1000,
      callback: () => {
        this.timeLeft--;
        this.timerText.setText(`Time: ${this.timeLeft}`);
        if (this.timeLeft <= 0) {
          this.endGame();
        }
      },
      loop: true
    });
  }

  endGame() {
    if (this.timeEvent) {
      this.timeEvent.remove();
    }

    this.input.enabled = false;

    const gameOverBg = this.add.graphics();
    gameOverBg.fillStyle(0x000000, 0.8);
    gameOverBg.fillRect(0, 0, 800, 600);

    this.add.text(400, 250, 'Game Over!', {
      fontSize: '48px',
      fill: '#FFFFFF'
    }).setOrigin(0.5);

    this.add.text(400, 300, `Final Score: ${this.score}`, {
      fontSize: '32px',
      fill: '#FFFFFF'
    }).setOrigin(0.5);

    const restartBtn = this.add.text(400, 350, 'Play Again', {
      fontSize: '24px',
      fill: '#FFFFFF',
      backgroundColor: '#4CAF50',
      padding: { x: 20, y: 10 }
    }).setOrigin(0.5).setInteractive();

    restartBtn.on('pointerdown', () => {
      this.scene.restart();
    });
  }

  update() {
    // Game update logic
  }
}

// Game configuration
const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  parent: 'game-container',
  backgroundColor: '#87CEEB',
  scene: SortingWasteGame,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  }
};

// Start the game
const game = new Phaser.Game(config);
