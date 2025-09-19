// Compost Education Game - Pure Phaser Implementation
class CompostGame extends Phaser.Scene {
  constructor() {
    super({ key: 'CompostGame' });
    this.score = 0;
    this.lives = 3;
    this.itemsProcessed = 0;
    this.gameSpeed = 1000;
    this.gameTimer = null;
  }

  preload() {
    // Create placeholder assets
    this.load.image('compostBin', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==');
    this.load.image('trashBin', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==');
  }

  create() {
    // Background
    this.add.rectangle(400, 300, 800, 600, 0x90EE90);
    
    // Title
    this.add.text(400, 30, 'Composting Game', { 
      fontSize: '32px', 
      fill: '#000',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    // Instructions
    this.add.text(400, 70, 'Click on items that CAN be composted!', { 
      fontSize: '18px', 
      fill: '#000'
    }).setOrigin(0.5);

    // Score and lives display
    this.scoreText = this.add.text(16, 16, 'Score: 0', {
      fontSize: '20px',
      fill: '#000'
    });

    this.livesText = this.add.text(16, 40, 'Lives: ♥♥♥', {
      fontSize: '20px',
      fill: '#FF0000'
    });

    // Items that can and cannot be composted
    this.compostableItems = [
      { name: 'Apple Core', color: 0xFF0000, compostable: true },
      { name: 'Banana Peel', color: 0xFFFF00, compostable: true },
      { name: 'Coffee Grounds', color: 0x8B4513, compostable: true },
      { name: 'Egg Shells', color: 0xF5F5DC, compostable: true },
      { name: 'Grass Clippings', color: 0x228B22, compostable: true },
      { name: 'Leaves', color: 0x8FBC8F, compostable: true }
    ];

    this.nonCompostableItems = [
      { name: 'Plastic Bottle', color: 0x87CEEB, compostable: false },
      { name: 'Metal Can', color: 0xC0C0C0, compostable: false },
      { name: 'Glass Jar', color: 0x98FB98, compostable: false },
      { name: 'Meat', color: 0xDC143C, compostable: false },
      { name: 'Dairy', color: 0xFFFFFF, compostable: false },
      { name: 'Oil', color: 0xFFD700, compostable: false }
    ];

    this.allItems = [...this.compostableItems, ...this.nonCompostableItems];

    // Start spawning items
    this.spawnItem();
    
    // Game timer for increasing difficulty
    this.gameTimer = this.time.addEvent({
      delay: 10000, // Every 10 seconds
      callback: this.increaseDifficulty,
      callbackScope: this,
      loop: true
    });
  }

  spawnItem() {
    if (this.lives <= 0) return;

    const randomItem = Phaser.Utils.Array.GetRandom(this.allItems);
    const x = Phaser.Math.Between(100, 700);
    const y = Phaser.Math.Between(150, 500);

    const item = this.add.rectangle(x, y, 80, 60, randomItem.color)
      .setInteractive()
      .setData('compostable', randomItem.compostable)
      .setData('itemName', randomItem.name);

    // Add item label
    const label = this.add.text(x, y, randomItem.name, {
      fontSize: '12px',
      fill: '#000',
      align: 'center',
      backgroundColor: '#FFFFFF',
      padding: { x: 5, y: 2 }
    }).setOrigin(0.5);

    // Click handler
    item.on('pointerdown', () => {
      this.handleItemClick(item, label, randomItem);
    });

    // Auto-disappear after some time (penalty for not clicking compostable items)
    this.time.delayedCall(3000, () => {
      if (item.active && randomItem.compostable) {
        this.lives--;
        this.updateLives();
        this.showFeedback(x, y, `Missed ${randomItem.name}!`, 0xFF0000);
      }
      if (item.active) {
        item.destroy();
        label.destroy();
      }
    });

    // Schedule next item
    this.time.delayedCall(this.gameSpeed, () => {
      this.spawnItem();
    });
  }

  handleItemClick(item, label, itemData) {
    this.itemsProcessed++;
    
    if (itemData.compostable) {
      this.score += 10;
      this.showFeedback(item.x, item.y, '+10 ✓', 0x00FF00);
      this.showEducationalTip(itemData.name, true);
    } else {
      this.lives--;
      this.showFeedback(item.x, item.y, 'No! -1 Life', 0xFF0000);
      this.showEducationalTip(itemData.name, false);
      this.updateLives();
    }

    this.scoreText.setText('Score: ' + this.score);
    item.destroy();
    label.destroy();

    if (this.lives <= 0) {
      this.gameOver();
    }
  }

  showFeedback(x, y, message, color) {
    const feedback = this.add.text(x, y - 40, message, {
      fontSize: '16px',
      fill: '#' + color.toString(16).padStart(6, '0'),
      fontStyle: 'bold'
    }).setOrigin(0.5);

    this.tweens.add({
      targets: feedback,
      y: y - 80,
      alpha: 0,
      duration: 1000,
      onComplete: () => feedback.destroy()
    });
  }

  showEducationalTip(itemName, isCompostable) {
    const tips = {
      'Apple Core': 'Fruit cores decompose quickly and add nutrients!',
      'Banana Peel': 'Rich in potassium, great for compost!',
      'Coffee Grounds': 'Add nitrogen to your compost pile!',
      'Egg Shells': 'Provide calcium, but crush them first!',
      'Grass Clippings': 'High in nitrogen, mix with brown materials!',
      'Leaves': 'Brown materials provide carbon for compost!',
      'Plastic Bottle': 'Plastic never decomposes naturally!',
      'Metal Can': 'Metal should be recycled, not composted!',
      'Glass Jar': 'Glass is recyclable but not compostable!',
      'Meat': 'Attracts pests and creates bad odors!',
      'Dairy': 'Can attract rodents and smell bad!',
      'Oil': 'Disrupts the composting process!'
    };

    const tip = tips[itemName] || (isCompostable ? 'Good for compost!' : 'Not compostable!');
    
    const tipText = this.add.text(400, 550, tip, {
      fontSize: '14px',
      fill: isCompostable ? '#228B22' : '#DC143C',
      backgroundColor: '#FFFFFF',
      padding: { x: 10, y: 5 },
      align: 'center'
    }).setOrigin(0.5);

    this.time.delayedCall(2000, () => {
      if (tipText.active) tipText.destroy();
    });
  }

  updateLives() {
    const hearts = '♥'.repeat(this.lives) + '♡'.repeat(3 - this.lives);
    this.livesText.setText('Lives: ' + hearts);
  }

  increaseDifficulty() {
    this.gameSpeed = Math.max(500, this.gameSpeed - 100);
  }

  gameOver() {
    // Stop spawning
    if (this.gameTimer) {
      this.gameTimer.destroy();
    }

    const gameOverText = this.add.text(400, 250, `Game Over!\nFinal Score: ${this.score}\nItems Processed: ${this.itemsProcessed}`, {
      fontSize: '24px',
      fill: '#000',
      backgroundColor: '#FFFF00',
      padding: { x: 20, y: 10 },
      align: 'center'
    }).setOrigin(0.5);

    // Add restart button
    const restartBtn = this.add.rectangle(400, 350, 150, 40, 0x32CD32)
      .setInteractive()
      .on('pointerdown', () => this.scene.restart());

    this.add.text(400, 350, 'Play Again', {
      fontSize: '16px',
      fill: '#fff'
    }).setOrigin(0.5);

    // Add back to menu button
    const menuBtn = this.add.rectangle(400, 400, 150, 40, 0x4169E1)
      .setInteractive()
      .on('pointerdown', () => window.location.href = 'index.html');

    this.add.text(400, 400, 'Back to Menu', {
      fontSize: '16px',
      fill: '#fff'
    }).setOrigin(0.5);
  }
}

// Game configuration
const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  parent: 'game-container',
  backgroundColor: '#90EE90',
  scene: CompostGame,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  }
};

// Start the game
const game = new Phaser.Game(config);